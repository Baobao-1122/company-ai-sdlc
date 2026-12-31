#!/usr/bin/env node
/**
 * 标准库文档静态检查，CP-05 前本机运行；只用 Node 自带模块。
 *
 * 用法：node scripts/check-docs.mjs [--base <ref>] [--root <dir>]
 *   --base  判断「新文件」的基准，只支持分支名或提交号，默认 origin/main
 *   --root  要检查的仓库目录，默认当前所在仓库
 * 环境变量：SDLC_DENYLIST_FILE 指向仓库外的真实项目名名单，每行一个，# 开头为注释
 * 退出码：0 无错误；1 有错误；2 检查未完成（参数、基准或名单有误）
 */
import { execFileSync } from "node:child_process"
import { lstatSync, readFileSync } from "node:fs"
import path from "node:path"
import { checkLinks } from "./lib/check-links.mjs"
import {
  DENYLIST_ENV,
  checkLineLimit,
  checkNames,
  checkPacks,
  checkSecrets,
  loadDenylist,
} from "./lib/check-content.mjs"

const DEFAULT_BASE = "origin/main"
const REF_PATTERN = /^[A-Za-z0-9][A-Za-z0-9._/-]*$/
const BINARY_SNIFF_BYTES = 8000
const GIT_MAX_BUFFER = 64 * 1024 * 1024
const VALUE_FLAGS = ["--base", "--root"]
const LEVEL_MARK = { error: "❌", warn: "⚠️" }

/** @param {string} line */
function print(line) {
  process.stdout.write(`${line}\n`)
}

/** @param {string[]} argv */
function parseArgs(argv) {
  const args = { base: DEFAULT_BASE, root: process.cwd() }
  for (let i = 0; i < argv.length; i += 2) {
    const flag = argv[i]
    const value = argv[i + 1]
    if (!VALUE_FLAGS.includes(flag)) throw new Error(`未知参数：${flag}`)
    if (!value || value.startsWith("--")) throw new Error(`${flag} 缺少取值`)
    args[flag.slice(2)] = value
  }
  if (!REF_PATTERN.test(args.base)) throw new Error(`--base 取值不合法：${args.base}`)
  return args
}

/**
 * @param {string} cwd
 * @param {string[]} args
 */
function git(cwd, args) {
  return execFileSync("git", args, { cwd, encoding: "utf8", maxBuffer: GIT_MAX_BUFFER, stdio: ["ignore", "pipe", "pipe"] })
}

/**
 * 只收普通文件：符号链接、子模块目录、已删除的文件都跳过，不顺着链接读到仓库外。
 * @param {string} root
 * @param {string} file
 */
function isRegularFile(root, file) {
  try {
    return lstatSync(path.join(root, file)).isFile()
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "ENOENT") return false
    throw error
  }
}

/** @param {string} root */
function listFiles(root) {
  const output = git(root, ["ls-files", "-z", "--cached", "--others", "--exclude-standard"])
  const files = new Set(output.split("\0").filter(Boolean))
  return [...files].filter((file) => isRegularFile(root, file)).sort()
}

/**
 * @param {string} root
 * @param {string} base
 */
function listBaseFiles(root, base) {
  try {
    git(root, ["rev-parse", "--verify", "--quiet", `${base}^{commit}`])
  } catch (error) {
    throw new Error(`找不到基准 ${base}，请先 git fetch 或用 --base 指定`, { cause: error })
  }
  // 只收普通文件（blob）；子模块在基准上是 commit，读不出各行
  const output = git(root, ["ls-tree", "-r", "-z", `${base}^{commit}`])
  const blobs = output
    .split("\0")
    .filter((entry) => /^\d+ blob /.test(entry))
    .map((entry) => entry.slice(entry.indexOf("\t") + 1))
  return new Set(blobs)
}

/**
 * @param {string} root
 * @param {string} base
 * @param {Set<string>} baseFiles
 * @returns {(file: string) => Set<string>}
 */
function baseLinesReader(root, base, baseFiles) {
  const cache = new Map()
  return (file) => {
    if (!baseFiles.has(file)) return new Set()
    if (!cache.has(file)) cache.set(file, new Set(splitLines(git(root, ["show", `${base}:${file}`]))))
    return cache.get(file)
  }
}

/**
 * 按行切开，去掉 Windows 换行留下的 \r，使工作区与基准的行可以比较。
 * @param {string} text
 */
function splitLines(text) {
  return text.split("\n").map((line) => (line.endsWith("\r") ? line.slice(0, -1) : line))
}

/**
 * 读取文本文件；二进制文件返回 null。
 * @param {string} root
 * @param {string} file
 */
function readText(root, file) {
  const buffer = readFileSync(path.join(root, file))
  if (buffer.subarray(0, BINARY_SNIFF_BYTES).includes(0)) return null
  return splitLines(buffer.toString("utf8")).join("\n")
}

/** @param {{ level: string, check: string, file: string, line: number | null, message: string }} finding */
function formatFinding(finding) {
  const location = finding.line ? `${finding.file}:${finding.line}` : finding.file
  return `${LEVEL_MARK[finding.level]} [${finding.check}] ${location} ${finding.message}`
}

/** @param {string[]} argv */
function run(argv) {
  const args = parseArgs(argv)
  const root = git(args.root, ["rev-parse", "--show-toplevel"]).trim()
  const baseFiles = listBaseFiles(root, args.base)
  const denylist = loadDenylist(root, process.env[DENYLIST_ENV])
  const docs = listFiles(root)
    .map((file) => ({ file, text: readText(root, file) }))
    .filter((doc) => doc.text !== null)

  const findings = [
    ...checkLinks(docs, root),
    ...checkLineLimit(docs, baseFiles),
    ...checkSecrets(docs),
    ...checkNames(docs, denylist.names, baseLinesReader(root, args.base, baseFiles)),
    ...checkPacks(root),
  ]
  if (denylist.note) findings.push({ level: "warn", check: "项目名", file: DENYLIST_ENV, line: null, message: denylist.note })

  print(`文档检查：基准 ${args.base}，文本文件 ${docs.length} 个`)
  findings.forEach((finding) => print(formatFinding(finding)))
  const errors = findings.filter((finding) => finding.level === "error").length
  print(`错误 ${errors}，提示 ${findings.length - errors}`)
  return errors > 0 ? 1 : 0
}

try {
  process.exitCode = run(process.argv.slice(2))
} catch (error) {
  process.stderr.write(`检查未完成：${error instanceof Error ? error.message : String(error)}\n`)
  process.exitCode = 2
}
