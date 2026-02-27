import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { BookingForm } from './booking-form';

export default function BookingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 py-12 bg-gray-50">
        <div className="container mx-auto px-4 max-w-3xl">
          <BookingForm />
        </div>
      </main>

      <Footer />
    </div>
  );
}
