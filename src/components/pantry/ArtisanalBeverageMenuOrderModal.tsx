import React, { useState } from 'react';
import {
  SANCTUARY_BEVERAGE_MENU,
  PantryBeverageItem,
  BaristaOrderTicket
} from '../../data/pantryMenuData';
import { Modal } from '../ui/Modal';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { formatINR } from '../../utils/formatters';
import {
  Coffee,
  Sparkles,
  CupSoda,
  Send,
  Clock,
  Heart,
  CheckCircle2
} from 'lucide-react';

export interface ArtisanalBeverageMenuOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  customerName?: string;
  defaultLocation?: string;
  onOrderPlaced?: (ticket: BaristaOrderTicket) => void;
}

export const ArtisanalBeverageMenuOrderModal: React.FC<ArtisanalBeverageMenuOrderModalProps> = ({
  isOpen,
  onClose,
  customerName = 'Ananya Reddy',
  defaultLocation = 'Master Styling Chair #3',
  onOrderPlaced,
}) => {
  const [selectedItem, setSelectedItem] = useState<PantryBeverageItem>(SANCTUARY_BEVERAGE_MENU[0]);
  const [customization, setCustomization] = useState('Light honey, warm service');
  const [deliveryLocation, setDeliveryLocation] = useState(defaultLocation);

  if (!isOpen) return null;

  const handleOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const ticket: BaristaOrderTicket = {
      id: `bar-${Date.now()}`,
      ticketNumber: `BAR-0${Math.floor(80 + Math.random() * 50)}`,
      customerName,
      deliveryLocation,
      items: [
        {
          beverageName: selectedItem.name,
          customization,
          quantity: 1,
        },
      ],
      orderedAt: new Date().toISOString(),
      status: 'brewing',
      baristaName: 'Arjun Som (Head Barista)',
    };

    onOrderPlaced?.(ticket);
    alert(`Barista Ticket #${ticket.ticketNumber} transmitted to Sanctuary Pantry! Delivering to ${deliveryLocation}.`);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="xl"
      title="Sanctuary Barista Bar & Artisanal Refreshments Menu"
      subtitle={`Complimentary Hospitality Service • Ordering for ${customerName}`}
    >
      <form onSubmit={handleOrder} className="space-y-4 text-xs text-stone-800">
        {/* Destination Station */}
        <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E8DFC8] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Coffee className="w-4 h-4 text-[#8C2D4A]" />
            <strong className="text-stone-900 font-bold">Delivery Destination Station:</strong>
          </div>

          <select
            value={deliveryLocation}
            onChange={(e) => setDeliveryLocation(e.target.value)}
            className="px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs font-semibold"
          >
            <option value="Master Styling Chair #1">Master Styling Chair #1</option>
            <option value="Master Styling Chair #2">Master Styling Chair #2</option>
            <option value="Master Styling Chair #3">Master Styling Chair #3 (Balayage)</option>
            <option value="Alma Soprano Laser Suite #1">Alma Soprano Laser Suite #1</option>
            <option value="HydraFacial Chamber #2">HydraFacial Chamber #2</option>
            <option value="Ayurvedic Shirodhara Suite #4">Ayurvedic Shirodhara Suite #4</option>
            <option value="Russian Manicure Bar #1">Russian Manicure Bar #1</option>
            <option value="Bridal VIP Penthouse">Bridal VIP Penthouse</option>
          </select>
        </div>

        {/* Beverage Items Grid */}
        <div className="space-y-2">
          <span className="text-[10px] text-stone-400 uppercase font-bold block">
            Select Artisanal Beverage:
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[340px] overflow-y-auto pr-1">
            {SANCTUARY_BEVERAGE_MENU.map((item) => {
              const isSelected = selectedItem.id === item.id;

              return (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => setSelectedItem(item)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-[#FAF7F2] border-[#8C2D4A] shadow-xs ring-1 ring-[#8C2D4A]'
                      : 'bg-white border-[#E8DFC8] hover:border-stone-400'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <Badge variant="gold" size="xs">
                      {item.isComplimentaryForVIP ? 'Complimentary VIP' : formatINR(item.standardPriceINR)}
                    </Badge>
                    <span className="font-mono text-[10px] text-stone-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {item.brewTimeMinutes} mins
                    </span>
                  </div>

                  <strong className="text-stone-900 block text-xs font-serif">
                    {item.name}
                  </strong>
                  <p className="text-[10px] text-stone-600 leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex flex-wrap gap-1 pt-1 border-t border-[#E8DFC8]/60">
                    {item.dietaryTags.map((tag, idx) => (
                      <span key={idx} className="text-[9px] px-1 py-0.2 rounded bg-stone-100 text-stone-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Customization Input */}
        <div>
          <label className="block text-[11px] font-bold text-stone-700 mb-1">
            Dietary Preferences & Customizations
          </label>
          <input
            type="text"
            value={customization}
            onChange={(e) => setCustomization(e.target.value)}
            placeholder="e.g. Oat milk, zero sugar, extra saffron threads"
            className="w-full px-3 py-1.5 rounded-lg border border-[#E8DFC8] bg-white text-xs"
          />
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-stone-200">
          <Button variant="ghost" size="sm" type="button" onClick={onClose}>
            Cancel
          </Button>

          <Button variant="primary" size="sm" type="submit" leftIcon={<Send className="w-4 h-4" />}>
            Transmit Order to Barista Station
          </Button>
        </div>
      </form>
    </Modal>
  );
};
