# Generated TypeScript README
This README will guide you through the process of using the generated JavaScript SDK package for the connector `example`. It will also provide examples on how to use your generated SDK to call your Data Connect queries and mutations.

**If you're looking for the `React README`, you can find it at [`dataconnect-generated/react/README.md`](./react/README.md)**

***NOTE:** This README is generated alongside the generated SDK. If you make changes to this file, they will be overwritten when the SDK is regenerated.*

# Table of Contents
- [**Overview**](#generated-javascript-readme)
- [**Accessing the connector**](#accessing-the-connector)
  - [*Connecting to the local Emulator*](#connecting-to-the-local-emulator)
- [**Queries**](#queries)
  - [*ListEnvironments*](#listenvironments)
  - [*GetFunctionLogs*](#getfunctionlogs)
- [**Mutations**](#mutations)
  - [*CreateProject*](#createproject)
  - [*CreateFunction*](#createfunction)

# Accessing the connector
A connector is a collection of Queries and Mutations. One SDK is generated for each connector - this SDK is generated for the connector `example`. You can find more information about connectors in the [Data Connect documentation](https://firebase.google.com/docs/data-connect#how-does).

You can use this generated SDK by importing from the package `@dataconnect/generated` as shown below. Both CommonJS and ESM imports are supported.

You can also follow the instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#set-client).

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
```

## Connecting to the local Emulator
By default, the connector will connect to the production service.

To connect to the emulator, you can use the following code.
You can also follow the emulator instructions from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#instrument-clients).

```typescript
import { connectDataConnectEmulator, getDataConnect } from 'firebase/data-connect';
import { connectorConfig } from '@dataconnect/generated';

const dataConnect = getDataConnect(connectorConfig);
connectDataConnectEmulator(dataConnect, 'localhost', 9399);
```

After it's initialized, you can call your Data Connect [queries](#queries) and [mutations](#mutations) from your generated SDK.

# Queries

There are two ways to execute a Data Connect Query using the generated Web SDK:
- Using a Query Reference function, which returns a `QueryRef`
  - The `QueryRef` can be used as an argument to `executeQuery()`, which will execute the Query and return a `QueryPromise`
- Using an action shortcut function, which returns a `QueryPromise`
  - Calling the action shortcut function will execute the Query and return a `QueryPromise`

The following is true for both the action shortcut function and the `QueryRef` function:
- The `QueryPromise` returned will resolve to the result of the Query once it has finished executing
- If the Query accepts arguments, both the action shortcut function and the `QueryRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Query
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each query. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-queries).

## ListEnvironments
You can execute the `ListEnvironments` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
listEnvironments(vars: ListEnvironmentsVariables, options?: ExecuteQueryOptions): QueryPromise<ListEnvironmentsData, ListEnvironmentsVariables>;

interface ListEnvironmentsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: ListEnvironmentsVariables): QueryRef<ListEnvironmentsData, ListEnvironmentsVariables>;
}
export const listEnvironmentsRef: ListEnvironmentsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
listEnvironments(dc: DataConnect, vars: ListEnvironmentsVariables, options?: ExecuteQueryOptions): QueryPromise<ListEnvironmentsData, ListEnvironmentsVariables>;

interface ListEnvironmentsRef {
  ...
  (dc: DataConnect, vars: ListEnvironmentsVariables): QueryRef<ListEnvironmentsData, ListEnvironmentsVariables>;
}
export const listEnvironmentsRef: ListEnvironmentsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the listEnvironmentsRef:
```typescript
const name = listEnvironmentsRef.operationName;
console.log(name);
```

### Variables
The `ListEnvironments` query requires an argument of type `ListEnvironmentsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface ListEnvironmentsVariables {
  projectId: UUIDString;
}
```
### Return Type
Recall that executing the `ListEnvironments` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `ListEnvironmentsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface ListEnvironmentsData {
  environments: ({
    name: string;
    url: string;
  })[];
}
```
### Using `ListEnvironments`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, listEnvironments, ListEnvironmentsVariables } from '@dataconnect/generated';

// The `ListEnvironments` query requires an argument of type `ListEnvironmentsVariables`:
const listEnvironmentsVars: ListEnvironmentsVariables = {
  projectId: ..., 
};

// Call the `listEnvironments()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await listEnvironments(listEnvironmentsVars);
// Variables can be defined inline as well.
const { data } = await listEnvironments({ projectId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await listEnvironments(dataConnect, listEnvironmentsVars);

console.log(data.environments);

// Or, you can use the `Promise` API.
listEnvironments(listEnvironmentsVars).then((response) => {
  const data = response.data;
  console.log(data.environments);
});
```

### Using `ListEnvironments`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, listEnvironmentsRef, ListEnvironmentsVariables } from '@dataconnect/generated';

// The `ListEnvironments` query requires an argument of type `ListEnvironmentsVariables`:
const listEnvironmentsVars: ListEnvironmentsVariables = {
  projectId: ..., 
};

// Call the `listEnvironmentsRef()` function to get a reference to the query.
const ref = listEnvironmentsRef(listEnvironmentsVars);
// Variables can be defined inline as well.
const ref = listEnvironmentsRef({ projectId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = listEnvironmentsRef(dataConnect, listEnvironmentsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.environments);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.environments);
});
```

## GetFunctionLogs
You can execute the `GetFunctionLogs` query using the following action shortcut function, or by calling `executeQuery()` after calling the following `QueryRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
getFunctionLogs(vars: GetFunctionLogsVariables, options?: ExecuteQueryOptions): QueryPromise<GetFunctionLogsData, GetFunctionLogsVariables>;

interface GetFunctionLogsRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: GetFunctionLogsVariables): QueryRef<GetFunctionLogsData, GetFunctionLogsVariables>;
}
export const getFunctionLogsRef: GetFunctionLogsRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `QueryRef` function.
```typescript
getFunctionLogs(dc: DataConnect, vars: GetFunctionLogsVariables, options?: ExecuteQueryOptions): QueryPromise<GetFunctionLogsData, GetFunctionLogsVariables>;

interface GetFunctionLogsRef {
  ...
  (dc: DataConnect, vars: GetFunctionLogsVariables): QueryRef<GetFunctionLogsData, GetFunctionLogsVariables>;
}
export const getFunctionLogsRef: GetFunctionLogsRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the getFunctionLogsRef:
```typescript
const name = getFunctionLogsRef.operationName;
console.log(name);
```

### Variables
The `GetFunctionLogs` query requires an argument of type `GetFunctionLogsVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface GetFunctionLogsVariables {
  functionId: UUIDString;
}
```
### Return Type
Recall that executing the `GetFunctionLogs` query returns a `QueryPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `GetFunctionLogsData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface GetFunctionLogsData {
  deploymentLogs: ({
    timestamp: TimestampString;
    status: string;
    gitCommitHash: string;
  })[];
}
```
### Using `GetFunctionLogs`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, getFunctionLogs, GetFunctionLogsVariables } from '@dataconnect/generated';

// The `GetFunctionLogs` query requires an argument of type `GetFunctionLogsVariables`:
const getFunctionLogsVars: GetFunctionLogsVariables = {
  functionId: ..., 
};

// Call the `getFunctionLogs()` function to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await getFunctionLogs(getFunctionLogsVars);
// Variables can be defined inline as well.
const { data } = await getFunctionLogs({ functionId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await getFunctionLogs(dataConnect, getFunctionLogsVars);

console.log(data.deploymentLogs);

// Or, you can use the `Promise` API.
getFunctionLogs(getFunctionLogsVars).then((response) => {
  const data = response.data;
  console.log(data.deploymentLogs);
});
```

### Using `GetFunctionLogs`'s `QueryRef` function

```typescript
import { getDataConnect, executeQuery } from 'firebase/data-connect';
import { connectorConfig, getFunctionLogsRef, GetFunctionLogsVariables } from '@dataconnect/generated';

// The `GetFunctionLogs` query requires an argument of type `GetFunctionLogsVariables`:
const getFunctionLogsVars: GetFunctionLogsVariables = {
  functionId: ..., 
};

// Call the `getFunctionLogsRef()` function to get a reference to the query.
const ref = getFunctionLogsRef(getFunctionLogsVars);
// Variables can be defined inline as well.
const ref = getFunctionLogsRef({ functionId: ..., });

// You can also pass in a `DataConnect` instance to the `QueryRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = getFunctionLogsRef(dataConnect, getFunctionLogsVars);

// Call `executeQuery()` on the reference to execute the query.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeQuery(ref);

console.log(data.deploymentLogs);

// Or, you can use the `Promise` API.
executeQuery(ref).then((response) => {
  const data = response.data;
  console.log(data.deploymentLogs);
});
```

# Mutations

There are two ways to execute a Data Connect Mutation using the generated Web SDK:
- Using a Mutation Reference function, which returns a `MutationRef`
  - The `MutationRef` can be used as an argument to `executeMutation()`, which will execute the Mutation and return a `MutationPromise`
- Using an action shortcut function, which returns a `MutationPromise`
  - Calling the action shortcut function will execute the Mutation and return a `MutationPromise`

The following is true for both the action shortcut function and the `MutationRef` function:
- The `MutationPromise` returned will resolve to the result of the Mutation once it has finished executing
- If the Mutation accepts arguments, both the action shortcut function and the `MutationRef` function accept a single argument: an object that contains all the required variables (and the optional variables) for the Mutation
- Both functions can be called with or without passing in a `DataConnect` instance as an argument. If no `DataConnect` argument is passed in, then the generated SDK will call `getDataConnect(connectorConfig)` behind the scenes for you.

Below are examples of how to use the `example` connector's generated functions to execute each mutation. You can also follow the examples from the [Data Connect documentation](https://firebase.google.com/docs/data-connect/web-sdk#using-mutations).

## CreateProject
You can execute the `CreateProject` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createProject(vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface CreateProjectRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
}
export const createProjectRef: CreateProjectRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createProject(dc: DataConnect, vars: CreateProjectVariables): MutationPromise<CreateProjectData, CreateProjectVariables>;

interface CreateProjectRef {
  ...
  (dc: DataConnect, vars: CreateProjectVariables): MutationRef<CreateProjectData, CreateProjectVariables>;
}
export const createProjectRef: CreateProjectRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createProjectRef:
```typescript
const name = createProjectRef.operationName;
console.log(name);
```

### Variables
The `CreateProject` mutation requires an argument of type `CreateProjectVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateProjectVariables {
  name: string;
  firebaseProjectId: string;
  region?: string | null;
}
```
### Return Type
Recall that executing the `CreateProject` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateProjectData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateProjectData {
  project_insert: Project_Key;
}
```
### Using `CreateProject`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createProject, CreateProjectVariables } from '@dataconnect/generated';

// The `CreateProject` mutation requires an argument of type `CreateProjectVariables`:
const createProjectVars: CreateProjectVariables = {
  name: ..., 
  firebaseProjectId: ..., 
  region: ..., // optional
};

// Call the `createProject()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createProject(createProjectVars);
// Variables can be defined inline as well.
const { data } = await createProject({ name: ..., firebaseProjectId: ..., region: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createProject(dataConnect, createProjectVars);

console.log(data.project_insert);

// Or, you can use the `Promise` API.
createProject(createProjectVars).then((response) => {
  const data = response.data;
  console.log(data.project_insert);
});
```

### Using `CreateProject`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createProjectRef, CreateProjectVariables } from '@dataconnect/generated';

// The `CreateProject` mutation requires an argument of type `CreateProjectVariables`:
const createProjectVars: CreateProjectVariables = {
  name: ..., 
  firebaseProjectId: ..., 
  region: ..., // optional
};

// Call the `createProjectRef()` function to get a reference to the mutation.
const ref = createProjectRef(createProjectVars);
// Variables can be defined inline as well.
const ref = createProjectRef({ name: ..., firebaseProjectId: ..., region: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createProjectRef(dataConnect, createProjectVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.project_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.project_insert);
});
```

## CreateFunction
You can execute the `CreateFunction` mutation using the following action shortcut function, or by calling `executeMutation()` after calling the following `MutationRef` function, both of which are defined in [dataconnect-generated/index.d.ts](./index.d.ts):
```typescript
createFunction(vars: CreateFunctionVariables): MutationPromise<CreateFunctionData, CreateFunctionVariables>;

interface CreateFunctionRef {
  ...
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateFunctionVariables): MutationRef<CreateFunctionData, CreateFunctionVariables>;
}
export const createFunctionRef: CreateFunctionRef;
```
You can also pass in a `DataConnect` instance to the action shortcut function or `MutationRef` function.
```typescript
createFunction(dc: DataConnect, vars: CreateFunctionVariables): MutationPromise<CreateFunctionData, CreateFunctionVariables>;

interface CreateFunctionRef {
  ...
  (dc: DataConnect, vars: CreateFunctionVariables): MutationRef<CreateFunctionData, CreateFunctionVariables>;
}
export const createFunctionRef: CreateFunctionRef;
```

If you need the name of the operation without creating a ref, you can retrieve the operation name by calling the `operationName` property on the createFunctionRef:
```typescript
const name = createFunctionRef.operationName;
console.log(name);
```

### Variables
The `CreateFunction` mutation requires an argument of type `CreateFunctionVariables`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:

```typescript
export interface CreateFunctionVariables {
  name: string;
  triggerType: string;
  runtimeVersion: string;
  projectId: UUIDString;
}
```
### Return Type
Recall that executing the `CreateFunction` mutation returns a `MutationPromise` that resolves to an object with a `data` property.

The `data` property is an object of type `CreateFunctionData`, which is defined in [dataconnect-generated/index.d.ts](./index.d.ts). It has the following fields:
```typescript
export interface CreateFunctionData {
  function_insert: Function_Key;
}
```
### Using `CreateFunction`'s action shortcut function

```typescript
import { getDataConnect } from 'firebase/data-connect';
import { connectorConfig, createFunction, CreateFunctionVariables } from '@dataconnect/generated';

// The `CreateFunction` mutation requires an argument of type `CreateFunctionVariables`:
const createFunctionVars: CreateFunctionVariables = {
  name: ..., 
  triggerType: ..., 
  runtimeVersion: ..., 
  projectId: ..., 
};

// Call the `createFunction()` function to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await createFunction(createFunctionVars);
// Variables can be defined inline as well.
const { data } = await createFunction({ name: ..., triggerType: ..., runtimeVersion: ..., projectId: ..., });

// You can also pass in a `DataConnect` instance to the action shortcut function.
const dataConnect = getDataConnect(connectorConfig);
const { data } = await createFunction(dataConnect, createFunctionVars);

console.log(data.function_insert);

// Or, you can use the `Promise` API.
createFunction(createFunctionVars).then((response) => {
  const data = response.data;
  console.log(data.function_insert);
});
```

### Using `CreateFunction`'s `MutationRef` function

```typescript
import { getDataConnect, executeMutation } from 'firebase/data-connect';
import { connectorConfig, createFunctionRef, CreateFunctionVariables } from '@dataconnect/generated';

// The `CreateFunction` mutation requires an argument of type `CreateFunctionVariables`:
const createFunctionVars: CreateFunctionVariables = {
  name: ..., 
  triggerType: ..., 
  runtimeVersion: ..., 
  projectId: ..., 
};

// Call the `createFunctionRef()` function to get a reference to the mutation.
const ref = createFunctionRef(createFunctionVars);
// Variables can be defined inline as well.
const ref = createFunctionRef({ name: ..., triggerType: ..., runtimeVersion: ..., projectId: ..., });

// You can also pass in a `DataConnect` instance to the `MutationRef` function.
const dataConnect = getDataConnect(connectorConfig);
const ref = createFunctionRef(dataConnect, createFunctionVars);

// Call `executeMutation()` on the reference to execute the mutation.
// You can use the `await` keyword to wait for the promise to resolve.
const { data } = await executeMutation(ref);

console.log(data.function_insert);

// Or, you can use the `Promise` API.
executeMutation(ref).then((response) => {
  const data = response.data;
  console.log(data.function_insert);
});
```

