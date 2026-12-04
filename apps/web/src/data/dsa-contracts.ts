import { z } from 'zod';

export const DifficultyLevelSchema = z.enum(['BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'EXPERT']);
export type DifficultyLevel = z.infer<typeof DifficultyLevelSchema>;

export const CodeSnippetsSchema = z.object({
  cpp: z.string().default(''),
  java: z.string().default(''),
  python: z.string().default(''),
  javascript: z.string().default(''),
});
export type CodeSnippets = z.infer<typeof CodeSnippetsSchema>;

export const ProblemDifficultySchema = z.enum(['EASY', 'MEDIUM', 'HARD']);
export type ProblemDifficulty = z.infer<typeof ProblemDifficultySchema>;

export const ProblemExampleSchema = z.object({
  input: z.string(),
  output: z.string(),
  explanation: z.string().optional(),
});
export type ProblemExample = z.infer<typeof ProblemExampleSchema>;

export const ProblemTestCaseSchema = z.object({
  id: z.string().optional(),
  input: z.string(),
  expectedOutput: z.string(),
  isHidden: z.boolean().default(false),
});
export type ProblemTestCase = z.infer<typeof ProblemTestCaseSchema>;

export const DSAPracticeProblemSchema = z.object({
  id: z.string().uuid(),
  slug: z.string(),
  title: z.string(),
  difficulty: ProblemDifficultySchema,
  topicSlug: z.string(),
  description: z.string(),
  constraints: z.array(z.string()),
  examples: z.array(ProblemExampleSchema),
  hints: z.array(z.string()),
  starterCode: CodeSnippetsSchema,
  testCases: z.array(ProblemTestCaseSchema),
  order: z.number().int().default(0),
  isPublished: z.boolean().default(true),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type DSAPracticeProblem = z.infer<typeof DSAPracticeProblemSchema>;

export const SupportedLanguageSchema = z.enum(['python', 'javascript', 'cpp', 'java']);
export type SupportedLanguage = z.infer<typeof SupportedLanguageSchema>;

export const ExecutionStatusSchema = z.enum([
  'ACCEPTED',
  'WRONG_ANSWER',
  'TIME_LIMIT_EXCEEDED',
  'MEMORY_LIMIT_EXCEEDED',
  'COMPILATION_ERROR',
  'RUNTIME_ERROR',
]);
export type ExecutionStatus = z.infer<typeof ExecutionStatusSchema>;

export interface TestCaseResult {
  testCaseIndex: number;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  passed: boolean;
  executionTimeMs: number;
  errorMessage?: string | null;
  logs?: string | null;
}

export interface CodeExecutionResult {
  status: ExecutionStatus;
  runtimeMs: number;
  memoryKb: number;
  passedTestCases: number;
  totalTestCases: number;
  testResults: TestCaseResult[];
  stdout?: string | null;
  stderr?: string | null;
  compileError?: string | null;
}

export interface ProblemSubmission {
  id: string;
  userId: string;
  problemSlug: string;
  language: SupportedLanguage;
  code: string;
  status: ExecutionStatus;
  runtimeMs: number;
  memoryKb: number;
  passedTestCases: number;
  totalTestCases: number;
  createdAt: string;
}

export * from './dsa-curriculum-data';
