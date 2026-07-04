import ItemDetails from "@/Components/ItemDetails";
import ItemForm from "@/Components/ItemForm";
import { Form } from "@heroui/react";
import { discoverValidationDepths } from "next/dist/server/app-render/instant-validation/instant-validation";
import Image from "next/image";

export default async function Home() {

  let items = [];

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/items`, {
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });

    if (res.ok) {
      items = await res.json();
    }
  } catch (err) {
    console.error("Failed to fetch items:", err);
  }

  return (
    <div>
      
        <ItemForm></ItemForm>
     
      <hr></hr>
      {
        items.length > 0 ?
        <ItemDetails items={items}></ItemDetails>
        :
        <div className="flex justify-center my-5">No items available</div>
      }
    </div>
  );
}
