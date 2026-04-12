import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useMeQuery } from '../api/authApi.js'
import {
  setAuthInitialized,
  setCredentials,
} from '../app/authSlice.js'
import Loader from './Loader.jsx'

function AuthBootstrap({ children }) {
  const dispatch = useDispatch()
  const initialized = useSelector((state) => state.auth.initialized)
  const { data, isLoading, isError } = useMeQuery()

  useEffect(() => {
    if (data?.user) {
      dispatch(setCredentials({ user: data.user }))
    }
  }, [data, dispatch])

  useEffect(() => {
    if (isError && !initialized) {
      dispatch(setAuthInitialized())
    }
  }, [dispatch, initialized, isError])

  if (!initialized && isLoading) {
    return <Loader label="Loading your account..." />
  }

  return children
}

export default AuthBootstrap
