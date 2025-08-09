import React from 'react'
import {useTRPC} from '@/trpc/client'
import { useQuery } from '@tanstack/react-query';

const page = () => {
  const trpc = useTRPC();
  const {data}  = useQuery(trpc.createAI.queryOptions({text:"hello"}));



  return ( 
    <div>{JSON.stringify(data)}</div>
  )
}

export default page
