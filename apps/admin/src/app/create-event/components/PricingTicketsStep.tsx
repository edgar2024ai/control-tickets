import React from "react";
import { Input } from "@/shared/components/ui/Input";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { motion } from "framer-motion";

interface PricingTicketsStepProps {
  register: any;
  errors: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

import React, { useState } from "react";
import { Input } from "@/shared/components/ui/Input";
import { Button } from "@/shared/components/ui/Button";
import { Card } from "@/shared/components/ui/Card";
import { motion } from "framer-motion";
import { Plus, Trash2 } from "lucide-react";

interface PricingTicketsStepProps {
  register: any;
  errors: any;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

export const PricingTicketsStep: React.FC<PricingTicketsStepProps> = ({ register, errors, onChange }) => {
  const [ticketTypes, setTicketTypes] = useState([{ name: "", price: 0, capacity: 0 }]);

  const addTicketType = () => {
    setTicketTypes([...ticketTypes, { name: "", price: 0, capacity: 0 }]);
  };

  const removeTicketType = (index: number) => {
    if (ticketTypes.length > 1) {
      const newTypes = [...ticketTypes];
      newTypes.splice(index, 1);
      setTicketTypes(newTypes);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-2xl font-bold mb-6 text-white">Pricing & Tickets</h2>
      <div className="space-y-8">
        <div className="space-y-3">
          <label className="text-sm font-medium text-white/70 flex items-center gap-2">
            <span className="w-1 h-4 bg-apple-green rounded-full"></span>
            Default Event Price ($)
          </label>
          <Input
            type="number"
            {...register("price")}
            onChange={onChange}
            placeholder="0.00"
            className="bg-white/5 border-white/10 focus:border-apple-green/50 focus:ring-2 focus:ring-apple-green/20 transition-all rounded-xl h-12"
          />
          {errors.price && <p className="text-red-500 text-xs font-medium">{errors.price.message}</p>}
        </div>

        <div className="space-y-3">
          <label className="text-sm font-medium text-white/70 flex items-center gap-2">
            <span className="w-1 h-4 bg-apple-green rounded-full"></span>
            Global Capacity
          </label>
          <Input
            type="number"
            {...register("capacity")}
            onChange={onChange}
            placeholder="e.g. 500"
            className="bg-white/5 border-white/10 focus:border-apple-green/50 focus:ring-2 focus:ring-apple-green/20 transition-all rounded-xl h-12"
          />
          {errors.capacity && <p className="text-red-500 text-xs font-medium">{errors.capacity.message}</p>}
        </div>

        <hr className="border-white/10 my-8" />
        
        <h3 className="text-lg font-bold text-white mb-4">Custom Ticket Types</h3>
        <div className="space-y-4">
          {ticketTypes.map((type, index) => (
            <Card key={index} className="p-4 bg-white/5 border-white/10 backdrop-blur-xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase text-white/40">Ticket Name</label>
                  <Input
                    placeholder="e.g. VIP Pass"
                    onChange={(e) => {
                      const newTypes = [...ticketTypes];
                      newTypes[index].name = e.target.value;
                      setTicketTypes(newTypes);
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase text-white/40">Price ($)</label>
                  <Input
                    type="number"
                    placeholder="0.00"
                    onChange={(e) => {
                      const newTypes = [...ticketTypes];
                      newTypes[index].price = parseFloat(e.target.value) || 0;
                      setTicketTypes(newTypes);
                    }}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase text-white/40">Capacity</label>
                  <Input
                    type="number"
                    placeholder="0"
                    onChange={(e) => {
                      const newTypes = [...ticketTypes];
                      newTypes[index].capacity = parseInt(e.target.value) || 0;
                      setTicketTypes(newTypes);
                    }}
                  />
                </div>
                <div className="md:col-span-3 flex justify-end">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => removeTicketType(index)}
                    className="text-red-500 hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
          
          <Button 
            type="button" 
            variant="outline" 
            onClick={addTicketType}
            className="w-full border-white/10 hover:bg-white/5 text-white mt-4"
          >
            <Plus className="h-4 w-4 mr-2" /> Add Ticket Type
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

