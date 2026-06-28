# Basic Usage

Always prioritize using a supported framework over using the generated SDK
directly. Supported frameworks simplify the developer experience and help ensure
best practices are followed.




### React
For each operation, there is a wrapper hook that can be used to call the operation.

Here are all of the hooks that get generated:
```ts
import { useCreateProject, useCreateFunction, useListEnvironments, useGetFunctionLogs } from '@dataconnect/generated/react';
// The types of these hooks are available in react/index.d.ts

const { data, isPending, isSuccess, isError, error } = useCreateProject(createProjectVars);

const { data, isPending, isSuccess, isError, error } = useCreateFunction(createFunctionVars);

const { data, isPending, isSuccess, isError, error } = useListEnvironments(listEnvironmentsVars);

const { data, isPending, isSuccess, isError, error } = useGetFunctionLogs(getFunctionLogsVars);

```

Here's an example from a different generated SDK:

```ts
import { useListAllMovies } from '@dataconnect/generated/react';

function MyComponent() {
  const { isLoading, data, error } = useListAllMovies();
  if(isLoading) {
    return <div>Loading...</div>
  }
  if(error) {
    return <div> An Error Occurred: {error} </div>
  }
}

// App.tsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import MyComponent from './my-component';

function App() {
  const queryClient = new QueryClient();
  return <QueryClientProvider client={queryClient}>
    <MyComponent />
  </QueryClientProvider>
}
```



## Advanced Usage
If a user is not using a supported framework, they can use the generated SDK directly.

Here's an example of how to use it with the first 5 operations:

```js
import { createProject, createFunction, listEnvironments, getFunctionLogs } from '@dataconnect/generated';


// Operation CreateProject:  For variables, look at type CreateProjectVars in ../index.d.ts
const { data } = await CreateProject(dataConnect, createProjectVars);

// Operation CreateFunction:  For variables, look at type CreateFunctionVars in ../index.d.ts
const { data } = await CreateFunction(dataConnect, createFunctionVars);

// Operation ListEnvironments:  For variables, look at type ListEnvironmentsVars in ../index.d.ts
const { data } = await ListEnvironments(dataConnect, listEnvironmentsVars);

// Operation GetFunctionLogs:  For variables, look at type GetFunctionLogsVars in ../index.d.ts
const { data } = await GetFunctionLogs(dataConnect, getFunctionLogsVars);


```