import Head from "next/head";
import Card from "../components/common/Card";
import Button from "../components/common/Button";

export default function Home() {
  return (
    <div>
      <Head>
        <title>ALX Listing App</title>
      </Head>
      <main className="min-h-screen bg-gray-50 p-8">
        <h1 className="text-2xl font-bold mb-6">Welcome to ALX Listing App</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card
            title="Beautiful Apartment"
            description="A cozy place in the city center"
            image="/assets/placeholder.jpg"
          />
          <Card
            title="Beach House"
            description="Relax by the ocean"
            image="/assets/placeholder.jpg"
          />
          <Card
            title="Mountain Cabin"
            description="Escape to nature"
            image="/assets/placeholder.jpg"
          />
        </div>
        <div className="mt-6">
          <Button label="Explore More" onClick={() => alert("Button clicked!")} />
        </div>
      </main>
    </div>
  );
}
