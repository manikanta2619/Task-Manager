import { createContext, useCallback, useMemo, useReducer } from 'react';
import { taskApi } from '../api/services';

const TaskContext = createContext(null);

const initialState = {
  tasks: [],
  loading: false,
  error: '',
};

function reducer(state, action) {
  switch (action.type) {
    case 'LOADING':
      return { ...state, loading: true, error: '' };
    case 'SET_TASKS':
      return { ...state, loading: false, tasks: action.payload };
    case 'ERROR':
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}

export function TaskProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const loadTasks = useCallback(async () => {
    dispatch({ type: 'LOADING' });
    try {
      const { data } = await taskApi.list();
      dispatch({ type: 'SET_TASKS', payload: data });
      return data;
    } catch (error) {
      const message = error.response?.data?.message || 'Failed to fetch tasks';
      dispatch({ type: 'ERROR', payload: message });
      throw new Error(message);
    }
  }, []);

  const mutateTask = useCallback(async (action) => {
    await action();
    await loadTasks();
  }, [loadTasks]);

  const value = useMemo(
    () => ({
      ...state,
      loadTasks,
      createTask: (payload) => mutateTask(() => taskApi.create(payload)),
      updateTask: (id, payload) => mutateTask(() => taskApi.update(id, payload)),
      deleteTask: (id) => mutateTask(() => taskApi.remove(id)),
    }),
    [state, loadTasks, mutateTask],
  );

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

export default TaskContext;
