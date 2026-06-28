import { CreateProjectData, CreateProjectVariables, CreateFunctionData, CreateFunctionVariables, ListEnvironmentsData, ListEnvironmentsVariables, GetFunctionLogsData, GetFunctionLogsVariables } from '../';
import { UseDataConnectQueryResult, useDataConnectQueryOptions, UseDataConnectMutationResult, useDataConnectMutationOptions} from '@tanstack-query-firebase/react/data-connect';
import { UseQueryResult, UseMutationResult} from '@tanstack/react-query';
import { DataConnect } from 'firebase/data-connect';
import { FirebaseError } from 'firebase/app';


export function useCreateProject(options?: useDataConnectMutationOptions<CreateProjectData, FirebaseError, CreateProjectVariables>): UseDataConnectMutationResult<CreateProjectData, CreateProjectVariables>;
export function useCreateProject(dc: DataConnect, options?: useDataConnectMutationOptions<CreateProjectData, FirebaseError, CreateProjectVariables>): UseDataConnectMutationResult<CreateProjectData, CreateProjectVariables>;

export function useCreateFunction(options?: useDataConnectMutationOptions<CreateFunctionData, FirebaseError, CreateFunctionVariables>): UseDataConnectMutationResult<CreateFunctionData, CreateFunctionVariables>;
export function useCreateFunction(dc: DataConnect, options?: useDataConnectMutationOptions<CreateFunctionData, FirebaseError, CreateFunctionVariables>): UseDataConnectMutationResult<CreateFunctionData, CreateFunctionVariables>;

export function useListEnvironments(vars: ListEnvironmentsVariables, options?: useDataConnectQueryOptions<ListEnvironmentsData>): UseDataConnectQueryResult<ListEnvironmentsData, ListEnvironmentsVariables>;
export function useListEnvironments(dc: DataConnect, vars: ListEnvironmentsVariables, options?: useDataConnectQueryOptions<ListEnvironmentsData>): UseDataConnectQueryResult<ListEnvironmentsData, ListEnvironmentsVariables>;

export function useGetFunctionLogs(vars: GetFunctionLogsVariables, options?: useDataConnectQueryOptions<GetFunctionLogsData>): UseDataConnectQueryResult<GetFunctionLogsData, GetFunctionLogsVariables>;
export function useGetFunctionLogs(dc: DataConnect, vars: GetFunctionLogsVariables, options?: useDataConnectQueryOptions<GetFunctionLogsData>): UseDataConnectQueryResult<GetFunctionLogsData, GetFunctionLogsVariables>;
