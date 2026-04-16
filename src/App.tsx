import { useEffect } from 'react';
import { RouterProvider } from 'react-router-dom';
import { useAppDispatch } from '@/redux/hooks';
import { fetchAccount } from '@/redux/slice/accountSlide';
import { router } from '@/routes';

export default function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (window.location.pathname === '/login' || window.location.pathname === '/register') {
      return;
    }

    dispatch(fetchAccount());
  }, [dispatch]);

  return <RouterProvider router={router} />;
}
