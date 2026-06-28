import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface CreateFunctionData {
  function_insert: Function_Key;
}

export interface CreateFunctionVariables {
  name: string;
  triggerType: string;
  runtimeVersion: string;
  projectId: UUIDString;
}

export interface CreateProjectData {
  project_insert: Project_Key;
}

export interface CreateProjectVariables {
  name: string;
  firebaseProjectId: string;
  region?: string | null;
}

export interface DeploymentLog_Key {
  id: UUIDString;
  __typename?: 'DeploymentLog_Key';
}

export interface Environment_Key {
  id: UUIDString;
  __typename?: 'Environment_Key';
}

export interface FunctionConfig_Key {
  id: UUIDString;
  __typename?: 'FunctionConfig_Key';
}

export interface Function_Key {
  id: UUIDString;
  __typename?: 'Function_Key';
}

export interface GetFunctionLogsData {
  deploymentLogs: ({
    timestamp: TimestampString;
    status: string;
    gitCommitHash: string;
  })[];
}

export interface GetFunctionLogsVariables {
  functionId: UUIDString;
}

export interface ListEnvironmentsData {
  environments: ({
    name: string;
    url: string;
  })[];
}

export interface ListEnvironmentsVariables {
  projectId: UUIDString;
}

export interface Project_Key {
  id: UUIDString;
  __typename?: 'Project_Key';
}

interface CreateProjectRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
  operationName: string;
}
export const createProjectRef: CreateProjectRef;

export function createProject(vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;
export function createProject(dc: DataConnect, vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface CreateFunctionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFunctionVariables): MutationRef<CreateFunctionData, CreateFunctionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateFunctionVariables): MutationRef<CreateFunctionData, CreateFunctionVariables>;
  operationName: string;
}
export const createFunctionRef: CreateFunctionRef;

export function createFunction(vars: CreateFunctionVariables): MutationPromise<CreateFunctionData, CreateFunctionVariables>;
export function createFunction(dc: DataConnect, vars: CreateFunctionVariables): MutationPromise<CreateFunctionData, CreateFunctionVariables>;

interface ListEnvironmentsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListEnvironmentsVariables): QueryRef<ListEnvironmentsData, ListEnvironmentsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: ListEnvironmentsVariables): QueryRef<ListEnvironmentsData, ListEnvironmentsVariables>;
  operationName: string;
}
export const listEnvironmentsRef: ListEnvironmentsRef;

export function listEnvironments(vars: ListEnvironmentsVariables, options?: ExecuteQueryOptions): QueryPromise<ListEnvironmentsData, ListEnvironmentsVariables>;
export function listEnvironments(dc: DataConnect, vars: ListEnvironmentsVariables, options?: ExecuteQueryOptions): QueryPromise<ListEnvironmentsData, ListEnvironmentsVariables>;

interface GetFunctionLogsRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetFunctionLogsVariables): QueryRef<GetFunctionLogsData, GetFunctionLogsVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: GetFunctionLogsVariables): QueryRef<GetFunctionLogsData, GetFunctionLogsVariables>;
  operationName: string;
}
export const getFunctionLogsRef: GetFunctionLogsRef;

export function getFunctionLogs(vars: GetFunctionLogsVariables, options?: ExecuteQueryOptions): QueryPromise<GetFunctionLogsData, GetFunctionLogsVariables>;
export function getFunctionLogs(dc: DataConnect, vars: GetFunctionLogsVariables, options?: ExecuteQueryOptions): QueryPromise<GetFunctionLogsData, GetFunctionLogsVariables>;

