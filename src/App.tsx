import { useQuery } from '@tanstack/react-query'
import './App.css'
import Spinner from './components/Loader';
import { useState } from 'react';

type Todo = {
  userId: number,
  id: number,
  title: string,
  completed: boolean
}


function App() {

  const api = "https://jsonplaceholder.typicode.com";
  const [id, setId] = useState(0);
  const [on, setOn] = useState(true);

  const getTodos = async (id: number): Promise<Todo[]> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const response = await fetch((api + "/comments?postId=" + id));
    return await response.json();
  };

  // Note use useQueries instead of useQuery if you have
  // multiple query

  const {
      data, 
      isFetching, 
      isPending, 
      refetch,
      error
    } = useQuery({
    queryKey: ['todos', id], 
    queryFn: () => getTodos(id),
    enabled: on
  });

  if(error){
    alert("Something went wrong!");
  }


  return (
    <>
      <div className='min-h-screen flex flex-col justify-center items-center'>
        {isPending ? <Spinner/> : JSON.stringify(data?.slice(0, 10))}

        <div className='mt-7'>
            <button className='bg-blue-500 p-2 rounded-md text-white cursor-pointer'
              onClick={() => refetch()}
            >Refresh</button>
        </div>

        <div className='mt-7'>
            <button className='bg-blue-500 p-2 rounded-md text-white cursor-pointer'
              onClick={() => setId((prev) => prev + 1)}
            >Increment ID</button>
        </div>
      </div>
    </>
  )
}

export default App
