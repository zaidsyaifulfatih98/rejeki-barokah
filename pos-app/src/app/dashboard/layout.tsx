import SideBar from './../components/SideBar';
import DashboardHeader from './../components/DashboardHeader';

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className='flex min-h-screen'>
      <div className='sticky top-0 h-screen w-64 flex-shrink-0'>
        <SideBar />
      </div>
      <div className='flex flex-1 flex-col overflow-hidden'>
        <DashboardHeader />
        <main className='flex-1 overflow-y-auto bg-gray-50 p-6'>
          {children}
        </main>
      </div>
    </div>
  );
}

