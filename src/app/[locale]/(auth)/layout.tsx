export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-gold-50/30 dark:to-gold-900/5 p-4">
      {children}
    </div>
  );
}
