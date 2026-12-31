/**
 * 链接、锚点与「§」引用检查。
 * 只报能确定的问题：§ 引用只查紧跟在链接后的写法，目标文件由链接确定。
 */
import { lstatSync, readFileSync } from "node:fs"
import path from "node:path"

const SCOPE_DIRS = ["agents/", "docs/"]
const SCOPE_ROOT_FILES = ["README.md", "AGENTS.md"]
const LINK_PATTERN = /\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g
const SECTION_AFTER_LINK = /^\s?§(\d+(?:\.\d+)*)/
const URL_SCHEME = /^[a-z][a-z0-9+.-]*:/i
const FENCE = /^\s*(```|~~~)/
const HEADING = /^(#{1,6})\s+(.*?)\s*#*\s*$/
const HTML_ANCHOR = /<a\s+(?:id|name)="([^"]+)"/g

/** @param {string} file */
export function inLinkScope(file) {
  if (!file.endsWith(".md")) return false
  if (SCOPE_ROOT_FILES.includes(file)) return true
  return SCOPE_DIRS.some((dir) => file.startsWith(dir))
}

/**
 * 逐行给出代码块之外的行，保留行号。
 * @param {string} text
 * @returns {{ line: number, content: string }[]}
 */
function outsideFences(text) {
  const result = []
  let inFence = false
  text.split("\n").forEach((content, index) => {
    if (FENCE.test(content)) {
      inFence = !inFence
      return
    }
    if (!inFence) result.push({ line: index + 1, content })
  })
  return result
}

/**
 * 逐行给出正文（去掉行内代码），保留行号。
 * @param {string} text
 * @returns {{ line: number, content: string }[]}
 */
function proseLines(text) {
  return outsideFences(text).map(({ line, content }) => ({ line, content: content.replace(/`[^`]*`/g, "") }))
}

/**
 * 按 GitHub 规则生成标题锚点：去掉 ①、¹ 这类其他数字，保留行内代码里的文字。
 * @param {string} heading
 */
function slugify(heading) {
  return heading
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/`/g, "")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{Nd}\p{Nl}\p{Pc} -]/gu, "")
    .replace(/ /g, "-")
}

/** @param {string} text */
function headingsOf(text) {
  return outsideFences(text)
    .map(({ content }) => HEADING.exec(content))
    .filter(Boolean)
    .map((match) => match[2])
}

/** @param {string} text */
function anchorsOf(text) {
  const anchors = new Set()
  const seen = new Map()
  for (const heading of headingsOf(text)) {
    const slug = slugify(heading)
    const count = seen.get(slug) ?? 0
    anchors.add(count === 0 ? slug : `${slug}-${count}`)
    seen.set(slug, count + 1)
  }
  for (const match of text.matchAll(HTML_ANCHOR)) anchors.add(match[1])
  return anchors
}

/**
 * @param {string} text
 * @param {string} section 如 "3" 或 "3.1"
 */
function hasSection(text, section) {
  const escaped = section.replace(/\./g, "\\.")
  const pattern = new RegExp(`^§?\\s*${escaped}(?!\\d)(?!\\.\\d)`)
  return headingsOf(text).some((heading) => pattern.test(heading))
}

/**
 * @param {string} target
 * @returns {{ ok: true, value: string } | { ok: false }}
 */
function decodeTarget(target) {
  try {
    return { ok: true, value: decodeURIComponent(target) }
  } catch (error) {
    if (error instanceof URIError) return { ok: false }
    throw error
  }
}

/**
 * @param {string} root
 * @param {string} file
 * @returns {import("node:fs").Stats | null}
 */
function lstatOrNull(root, file) {
  try {
    return lstatSync(path.join(root, file))
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return null
    throw error
  }
}

/**
 * @param {string} root
 * @param {Map<string, string>} cache
 * @param {string} file
 */
function readTarget(root, cache, file) {
  if (!cache.has(file)) cache.set(file, readFileSync(path.join(root, file), "utf8"))
  return cache.get(file)
}

/**
 * @param {string} from 所在文件
 * @param {string} filePart 链接中 # 之前的部分
 */
function resolveTarget(from, filePart) {
  if (!filePart) return from
  if (filePart.startsWith("/")) return path.posix.normalize(filePart.slice(1))
  return path.posix.normalize(path.posix.join(path.posix.dirname(from), filePart))
}

/**
 * 检查一条链接，返回问题说明；没有问题返回 null。
 * @param {{ root: string, cache: Map<string, string> }} ctx
 * @param {string} from
 * @param {string} rawTarget
 * @param {string} after 链接之后的同行正文
 */
function checkOneLink(ctx, from, rawTarget, after) {
  const decoded = decodeTarget(rawTarget)
  if (!decoded.ok) return `链接编码无效：${rawTarget}`
  const [filePart, anchor] = decoded.value.split("#", 2)
  const target = resolveTarget(from, filePart)
  if (target.startsWith("../")) return `链接指向仓库外：${rawTarget}`
  const stat = lstatOrNull(ctx.root, target)
  if (!stat) return `链接指向的文件不存在：${rawTarget}`
  const isMarkdown = target.endsWith(".md") && stat.isFile()
  if (!isMarkdown) return null
  const text = readTarget(ctx.root, ctx.cache, target)
  if (anchor) return anchorsOf(text).has(anchor) ? null : `锚点不存在：${rawTarget}`
  const section = SECTION_AFTER_LINK.exec(after)?.[1]
  if (section && !hasSection(text, section)) return `§${section} 在 ${target} 中找不到对应章节`
  return null
}

/**
 * @param {{ file: string, text: string }} doc
 * @param {{ root: string, cache: Map<string, string> }} ctx
 */
function checkDoc(doc, ctx) {
  const findings = []
  for (const { line, content } of proseLines(doc.text)) {
    for (const match of content.matchAll(LINK_PATTERN)) {
      const rawTarget = match[1]
      if (URL_SCHEME.test(rawTarget)) continue
      const after = content.slice(match.index + match[0].length)
      const problem = checkOneLink(ctx, doc.file, rawTarget, after)
      if (problem) findings.push({ level: "error", check: "链接", file: doc.file, line, message: problem })
    }
  }
  return findings
}

/**
 * @param {{ file: string, text: string }[]} docs
 * @param {string} root
 */
export function checkLinks(docs, root) {
  const ctx = { root, cache: new Map() }
  return docs.filter((doc) => inLinkScope(doc.file)).flatMap((doc) => checkDoc(doc, ctx))
}
