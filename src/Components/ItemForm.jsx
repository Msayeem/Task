"use client";
import {Check} from "@gravity-ui/icons";
import {Button, Description, FieldError, Form, Input, Label, TextField} from "@heroui/react";
import { useRouter } from "next/navigation";
import React from 'react';
import toast from "react-hot-toast";

const ItemForm = () => {

  const router= useRouter();

  const onSubmit = async(e) => {
    e.preventDefault();
     const formData = new FormData(e.currentTarget);
    const itemInfo = Object.fromEntries(formData.entries());

    const res=await fetch(`${process.env.NEXT_PUBLIC_SERVER_URL}/items`, {
    method:'POST',
    headers:{
      'Content-Type':'application/json'
    },
    body:JSON.stringify(itemInfo)
  });
 const data=await res.json();

      if (data.insertedId) {
            toast.success("Submission successful!");
            e.target.reset()
            router.refresh();
        } else {
    toast.error("Something went wrong");
  }
  };

   

    return (
        <div  className="flex justify-center m-8">
             <Form className="flex w-96 flex-col gap-4" onSubmit={onSubmit}>
      <TextField
        isRequired
        name="name"
        type="name"
    
      >
        <Label>Item Name</Label>
        <Input placeholder="e.g. laptop" />
        <FieldError />
      </TextField>
      <TextField
        isRequired
        
        name="price"
        type="number"
       
      >
        <Label>Price</Label>
        <Input placeholder="e.g. 20" />
        <FieldError />
      </TextField>
      <div className="flex gap-2">
        <Button type="submit">
          <Check />
          Submit
        </Button>
        <Button type="reset" variant="secondary">
          Reset
        </Button>
      </div>
    </Form>
        </div>
    );
};

export default ItemForm;