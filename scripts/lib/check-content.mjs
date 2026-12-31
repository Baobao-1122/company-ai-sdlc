/**
 * 行数、密钥、真实项目名与能力包必备文件检查。
 */
import { existsSync, lstatSync, readdirSync, readFileSync, realpathSync } from "node:fs"
import path from "node:path"

const LINE_LIMIT = 300
const LINE_CHECK_SKIP = [/(^|\/)package-lock\.json$/, /(^|\/)pnpm-lock\.yaml$/, /\.lock$/]
const PACK_DIR = "agents"
const PACK_REQUIRED = ["AGENT.md", "contract.md", "evals.md", "lessons.md"]
export const DENYLIST_ENV = "SDLC_DENYLIST_FILE"

const SECRET_PATTERNS = [
  { name: "私钥", pattern: /-----BEGIN [A-Z ]*PRIVATE KEY-----/ },
  { name: "AWS 访问密钥", pattern: /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/ },
  { name: "GitHub 令牌", pattern: /\b(?:gh[pousr]_[A-Za-z0-9]{36}|github_pat_[A-Za-z0-9_]{22,})/ },
  { name: "API 密钥", pattern: /\bsk-[A-Za-z0-9_-]{20,}/ },
  { name: "Stripe 密钥", pattern: /\b[sr]k_live_[A-Za-z0-9]{16,}/ },
  { name: "Slack 令牌", pattern: /\bxox[abprs]-[A-Za-z0-9-]{10,}/ },
  { name: "Google API 密钥", pattern: /\bAIza[0-9A-Za-z_-]{35}\b/ },
]
// 关键字前允许 DB_、GITHUB_ 这类前缀，只排除字母和数字紧贴的情况
const ASSIGNMENT = /(?<![A-Za-z0-9])(?:password|passwd|pwd|secret|token|api[_-]?key|access[_-]?key)["']?\s*[:=]\s*["']?([^\s"'`,;()]{8,})/gi
const CONN_STRING = /\b(?:postgres(?:ql)?|mysql|mongodb(?:\+srv)?|rediss?|amqps?):\/\/[^\s:/@]*:([^\s@/]+)@/gi
const PLACEHOLDER = /^(?:\$|<|\{|%|process\.env|xxx|\*{3}|your[_-]|example|changeme|placeholder|\.\.\.)/i

/** @param {string} text */
function countLines(text) {
  const lines = text.split("\n")
  return lines.at(-1) === "" ? lines.length - 1 : lines.length
}

/**
 * @param {{ file: string, text: string }[]} docs
 * @param {Set<string>} baseFiles 基准分支上已有的文件
 */
export function checkLineLimit(docs, baseFiles) {
  const findings = []
  for (const doc of docs) {
    if (LINE_CHECK_SKIP.some((pattern) => pattern.test(doc.file))) continue
    const lines = countLines(doc.text)
    if (lines <= LINE_LIMIT) continue
    const existing = baseFiles.has(doc.file)
    findings.push({
      level: existing ? "warn" : "error",
      check: "行数",
      file: doc.file,
      line: null,
      message: existing
        ? `已有文件 ${lines} 行，超过 ${LINE_LIMIT}（不阻断，需已登记）`
        : `新文件 ${lines} 行，超过 ${LINE_LIMIT}`,
    })
  }
  return findings
}

/** @param {string} value */
function looksLikeRealValue(value) {
  if (PLACEHOLDER.test(value)) return false
  return /[A-Za-z]/.test(value) && /\d/.test(value)
}

/** @param {string} content */
function secretNameIn(content) {
  const hit = SECRET_PATTERNS.find(({ pattern }) => pattern.test(content))
  if (hit) return hit.name
  for (const match of content.matchAll(ASSIGNMENT)) {
    if (looksLikeRealValue(match[1])) return "疑似写死的密码或令牌"
  }
  for (const match of content.matchAll(CONN_STRING)) {
    if (looksLikeRealValue(match[1])) return "连接串里写死的密码"
  }
  return null
}

/** @param {{ file: string, text: string }[]} docs */
export function checkSecrets(docs) {
  const findings = []
  for (const doc of docs) {
    doc.text.split("\n").forEach((content, index) => {
      const name = secretNameIn(content)
      if (name) findings.push({ level: "error", check: "密钥", file: doc.file, line: index + 1, message: name })
    })
  }
  return findings
}

/**
 * 名单文件必须在仓库外，避免名单本身被提交。
 * @param {string} root
 * @param {string | undefined} listPath
 * @returns {{ names: { line: number, name: string }[], note: string | null }}
 */
export function loadDenylist(root, listPath) {
  if (!listPath) return { names: [], note: `未检查真实项目名：未设置 ${DENYLIST_ENV}` }
  const absolute = path.resolve(listPath)
  if (!existsSync(absolute)) throw new Error(`${DENYLIST_ENV} 指向的文件不存在：${absolute}`)
  const relative = path.relative(realpathSync.native(root), realpathSync.native(absolute))
  const outsideRepo = relative === ".." || relative.startsWith(`..${path.sep}`) || path.isAbsolute(relative)
  if (!outsideRepo) throw new Error(`${DENYLIST_ENV} 指向的名单文件在仓库里，请移到仓库外：${relative}`)
  const names = readFileSync(absolute, "utf8")
    .split("\n")
    .map((line, index) => ({ line: index + 1, name: line.trim().toLowerCase() }))
    .filter(({ name }) => name && !name.startsWith("#"))
  const note = names.length === 0 ? "未检查真实项目名：名单为空" : null
  return { names, note }
}

/**
 * 命中时只报名单文件里的行号，不回显名字。基准上原样存在的行算既有问题，只提示。
 * @param {{ file: string, text: string }[]} docs
 * @param {{ line: number, name: string }[]} names 名字已转小写
 * @param {(file: string) => Set<string>} baseLinesOf 基准分支上该文件的各行
 */
export function checkNames(docs, names, baseLinesOf) {
  const findings = []
  for (const doc of docs) {
    doc.text.split("\n").forEach((content, index) => {
      const lower = content.toLowerCase()
      const hit = names.find(({ name }) => lower.includes(name))
      if (!hit) return
      const existing = baseLinesOf(doc.file).has(content)
      findings.push({
        level: existing ? "warn" : "error",
        check: "项目名",
        file: doc.file,
        line: index + 1,
        message: `命中名单第 ${hit.line} 行${existing ? "（基准上已有，不阻断，需已登记）" : ""}`,
      })
    })
  }
  return findings
}

/**
 * 必备文件须是普通文件；符号链接不算，避免指向仓库外。
 * @param {string} file
 */
function isRegularFile(file) {
  try {
    return lstatSync(file).isFile()
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return false
    throw error
  }
}

/** @param {string} file */
function isSymlink(file) {
  try {
    return lstatSync(file).isSymbolicLink()
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return false
    throw error
  }
}

/** @param {string} root */
export function checkPacks(root) {
  const packRoot = path.join(root, PACK_DIR)
  // lstat 不跟随链接：agents 本身是符号链接（含悬空链接）时提示，不顺着检查
  if (!existsSync(packRoot) && !isSymlink(packRoot)) return []
  const findings = []
  if (isSymlink(packRoot)) {
    return [{ level: "warn", check: "能力包", file: `${PACK_DIR}/`, line: null, message: "agents 目录是符号链接，未检查" }]
  }
  for (const entry of readdirSync(packRoot, { withFileTypes: true })) {
    const file = `${PACK_DIR}/${entry.name}/`
    if (entry.isSymbolicLink()) {
      findings.push({ level: "warn", check: "能力包", file, line: null, message: "能力包目录是符号链接，未检查" })
      continue
    }
    if (!entry.isDirectory()) continue
    const missing = PACK_REQUIRED.filter((name) => !isRegularFile(path.join(packRoot, entry.name, name)))
    if (missing.length === 0) continue
    findings.push({ level: "error", check: "能力包", file, line: null, message: `缺少 ${missing.join("、")}` })
  }
  return findings
}
