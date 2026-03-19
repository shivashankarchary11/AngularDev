
export interface Task {
  id?: number;
  version?: number;
  label: string;
  completed: boolean;
  managerId?: number;
  manager?: string;
}

export const EMPTY_TASK_FORM: TaskCreateForm = {label: '', manager: null};

/**
 * Contains only {label, completed}
 */
export type TaskUpdateForm = Pick<Task, 'label' | 'completed'>;

/**
 * Contains : {label, manager}
 */
export type TaskCreateForm = Omit<Task, 'id' | 'version' | 'managerId' | 'completed'>;
// export type TaskCreateForm = Omit<Task, 'id' | 'version' | 'managerId' | 'completed' | 'gg'>; // def still accepted with 'gg'

// const d: TaskCreateForm = {vv: 'gg'}; // KO you cannot add new undeclared props
const e: TaskCreateForm = {label: 'hh'}; // not using optional manager prop
const f: TaskCreateForm = {}; // required label is missing

type MyOmit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;
// 'gg' detected as not being a keyof T
// So MyOmit slightly better than Omit
// export type TaskCreateForm2 = MyOmit<Task, 'id' | 'version' | 'managerId' | 'completed'|'gg'>; // KO with 'gg'
export type TaskCreateForm2 = MyOmit<Task, 'id' | 'version' | 'managerId' | 'completed'>;
const d2: TaskCreateForm2 = {vv: 'gg'}; // KO you cannot add new undeclared props
const e2: TaskCreateForm2 = {label: 'hh'}; // not using optional manager prop
const f2: TaskCreateForm2 = {}; // required label is missing

export class TaskFactory {
  static nextId = 0;

  static create(label: string, completed: boolean = false): Task {
    return {id: TaskFactory.nextId++, version: 0, label, completed, managerId: null};
  }
}

export enum TaskCompleteEnum {
  ALL = 'ALL', ACTIVE = 'ACTIVE', COMPLETED = 'COMPLETED'
}

