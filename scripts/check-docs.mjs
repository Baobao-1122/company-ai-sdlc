#!/usr/bin/env node
/**
 * 标准库文档静态检查，CP-05 前本机运行；只用 Node 自带模块。
 *
 * 用法：node scripts/check-docs.mjs [--root <dir>]
 *   --root  要检查的仓库目录，默认当前所在仓库
 * 退出码：0 无错误；1 有错误；2 检查未完成（参数有误）
 */
import { execFileSync } from "node:child_process"
import { lstatSync, readFileSync } from "node:fs"
import path from "node:path"
import { checkLinks } from "./lib/check-links.mjs"

const BINARY_SNIFF_BYTES = 8000
const GIT_MAX_BUFFER = 64 * 1024 * 1024
const VALUE_FLAGS = ["--root"]
const LEVEL_MARK = { error: "❌", warn: "⚠️" }

/** @param {string} line */
function print(line) {
  process.stdout.write(`${line}\n`)
}

/** @param {string[]} argv */
function parseArgs(argv) {
  const args = { root: process.cwd() }
  for (let i = 0; i < argv.length; i += 2) {
    const flag = argv[i]
    const value = argv[i + 1]
    if (!VALUE_FLAGS.includes(flag)) throw new Error(`未知参数：${flag}`)
    if (!value) throw new Error(`${flag} 缺少取值`)
    args[flag.slice(2)] = value
  }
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
 * 读取文本文件；二进制文件返回 null。
 * @param {string} root
 * @param {string} file
 */
function readText(root, file) {
  const buffer = readFileSync(path.join(root, file))
  if (buffer.subarray(0, BINARY_SNIFF_BYTES).includes(0)) return null
  return buffer.toString("utf8")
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
  const docs = listFiles(root)
    .map((file) => ({ file, text: readText(root, file) }))
    .filter((doc) => doc.text !== null)

  const findings = checkLinks(docs, root)

  print(`文档检查：文本文件 ${docs.length} 个`)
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
