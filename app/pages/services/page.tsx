import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import Link from "next/link";
import React from "react";

interface Service {
  name: string;
  time: string;
  price: string;
}

const services: Service[] = [
  { name: "Mow and Edge", time: "45 min", price: "$40" },
  { name: "Hedge Trim", time: "1 hr", price: "$65" },
  { name: "Leaf Haul", time: "2 hr", price: "$90" },
];

const page = () => {
  return (
    <main>

      <div className="grid grid-cols-3 gap-4">
        {
            services.map((service, index) =>(
                <Card key={index}>
                    <CardHeader>
                        <CardTitle>
                        {service.name}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>{service.time}</p>
                        <p>{service.price}</p>
                    </CardContent>
                </Card>
            ) )
        }
      </div>
    </main>
  );
};

export default page;
