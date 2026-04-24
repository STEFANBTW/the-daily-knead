'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Image from 'next/image';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

// Robust Temporary Database for Lagos Menu Items & Extended PDP data
type MenuItem = {
  id: string;
  name: string;
  price: string;
  desc: string;
  ingredients: string;
  nutritional: string;
  pairing: string;
  image: string;
};

type MenuSection = {
  title: string;
  items: MenuItem[];
};

const menuSections: MenuSection[] = [
  {
    title: "Proteins",
    items: [
      { id: "p1", name: "Beef (regular)", price: "₦800–₦1,200", desc: "Tender, slow-cooked beef imbued with traditional spices.", ingredients: "Beef, onions, thyme, curry powder, seasoning cubes, salt, pepper.", nutritional: "Calories: ~250kcal | Protein: 22g | Carbs: 0g | Fat: 15g", pairing: "Pairs beautifully with Eba and Egusi, or atop a steaming plate of White Rice.", image: "https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?q=80&w=1200" },
      { id: "p2", name: "Goat meat", price: "₦1,200–₦1,800", desc: "Premium assorted goat meat, robust in flavor, tenderized to perfection.", ingredients: "Goat meat, pepper soup spice, garlic, ginger, onions, salt.", nutritional: "Calories: ~280kcal | Protein: 25g | Carbs: 2g | Fat: 18g", pairing: "The quintessential match for Pounded Yam and Afang.", image: "https://images.unsplash.com/photo-1574653853027-5382a3d23a15?q=80&w=1200" },
      { id: "p3", name: "Chicken (soft)", price: "₦1,200–₦1,600", desc: "Juicy, fall-off-the-bone soft chicken, marinated in rich sauces.", ingredients: "Chicken cuts, tomatoes, peppers, seasoning, vegetable oil.", nutritional: "Calories: ~320kcal | Protein: 24g | Carbs: 3g | Fat: 22g", pairing: "A natural companion for Jollof Rice.", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1200" },
      { id: "p4", name: "Chicken (hard)", price: "₦1,500–₦2,000", desc: "The legendary hard chicken, offering that deeply satisfying chew and rich flavor.", ingredients: "Free-range chicken, intense local spices, garlic, ginger.", nutritional: "Calories: ~340kcal | Protein: 28g | Carbs: 2g | Fat: 20g", pairing: "Excellent with Ofada Rice or fried accompaniments.", image: "https://images.unsplash.com/photo-1598514982205-f36b96d1e8d4?q=80&w=1200" },
      { id: "p5", name: "Turkey", price: "₦2,000–₦2,800", desc: "Succulent, oversized peppered turkey wings, fried then stewed.", ingredients: "Turkey wings, bell peppers, habanero, onions, oil, spices.", nutritional: "Calories: ~400kcal | Protein: 35g | Carbs: 5g | Fat: 25g", pairing: "A luxurious pairing for Fried Rice and plantains.", image: "https://images.unsplash.com/photo-1534065612-401bfd8c90bd?q=80&w=1200" },
      { id: "p6", name: "Assorted meat", price: "₦1,200–₦1,800", desc: "A delightful textural roulette: shaki, ponmo, liver, and intestine.", ingredients: "Various cuts, bay leaves, thyme, traditional peppers.", nutritional: "Calories: ~300kcal | Protein: 20g | Carbs: 0g | Fat: 24g", pairing: "The undisputed king of Efo Riro and Amala.", image: "https://images.unsplash.com/photo-1544025162-811114b0b8c6?q=80&w=1200" },
      { id: "p7", name: "Catfish (portion)", price: "₦1,500–₦2,500", desc: "Fresh river catfish, simmered until succulent in rich peppered broth.", ingredients: "Catfish, pepper soup spices, scent leaf, onions, crayfish.", nutritional: "Calories: ~210kcal | Protein: 18g | Carbs: 4g | Fat: 14g", pairing: "Best enjoyed standalone as pepper soup with a cold drink, or beside plain white rice.", image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=1200" },
      { id: "p8", name: "Snail", price: "₦3,000–₦4,500", desc: "Crunchy, luxurious jumbo snails tossed in a fiery, sticky onion-pepper sauce.", ingredients: "Jumbo snails, habanero, onions, palm oil, salt.", nutritional: "Calories: ~180kcal | Protein: 22g | Carbs: 8g | Fat: 6g", pairing: "Premium enjoyment. Pairs best with chilled Palm Wine or Malt.", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1200" },
      { id: "p9", name: "Prawns", price: "₦2,500–₦3,500", desc: "Large, buttery grilled prawns seasoned with Suya spice and garlic.", ingredients: "Prawns, garlic butter, suya spice, lemon.", nutritional: "Calories: ~150kcal | Protein: 20g | Carbs: 1g | Fat: 8g", pairing: "Elevates any rice dish or enjoyed as a sophisticated starter.", image: "https://images.unsplash.com/photo-1559742811-822873691fc8?q=80&w=1200" }
    ]
  },
  {
    title: "Soups",
    items: [
      { id: "s1", name: "Egusi", price: "₦1,200–₦1,800", desc: "Rich melon seed soup, cooked with palm oil, bitterleaf, and deep umami notes.", ingredients: "Ground melon seeds, palm oil, bitterleaf, crayfish, locust beans.", nutritional: "Calories: ~480kcal | Protein: 18g | Carbs: 12g | Fat: 40g", pairing: "The universal choice for Eba or Fufu.", image: "https://images.unsplash.com/photo-1548943487-a2e4f43b4850?q=80&w=1200" },
      { id: "s2", name: "Ogbono", price: "₦1,200–₦1,800", desc: "The famous 'draw soup', rich, hearty, and deeply satisfying.", ingredients: "Ground ogbono seeds, palm oil, dry fish, crayfish, scent leaf.", nutritional: "Calories: ~410kcal | Protein: 15g | Carbs: 10g | Fat: 35g", pairing: "Perfectly coats chunks of Pounded Yam or Fufu.", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1200" },
      { id: "s3", name: "Efo riro", price: "₦1,500–₦2,000", desc: "Vibrant Yoruba spinach stew, loaded with locust beans and varied proteins.", ingredients: "Green spinach (tete), palm oil, locust beans (iru), dried fish, assorted meats.", nutritional: "Calories: ~350kcal | Protein: 22g | Carbs: 15g | Fat: 28g", pairing: "An undisputed match for Amala and White Rice.", image: "https://images.unsplash.com/photo-1544025162-811114b0b8c6?q=80&w=1200" },
      { id: "s4", name: "Okra", price: "₦1,000–₦1,500", desc: "Fresh, wildly flavorful okra soup, often cooked oil-less with seafood.", ingredients: "Fresh grated okra, crayfish, prawns, dry fish, local seasoning.", nutritional: "Calories: ~220kcal | Protein: 14g | Carbs: 18g | Fat: 10g", pairing: "Pairs well with Semo or Eba.", image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=1200" },
      { id: "s5", name: "Afang", price: "₦1,500–₦2,000", desc: "Premium South-South delicacy made from wild Afang leaves and waterleaf.", ingredients: "Afang leaves, waterleaf, periwinkles, stockfish, palm oil.", nutritional: "Calories: ~420kcal | Protein: 24g | Carbs: 20g | Fat: 32g", pairing: "Best eaten with Garri (Eba) or Pounded Yam.", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1200" },
      { id: "s6", name: "Edikaikong", price: "₦1,800–₦2,500", desc: "The king of vegetable soups, densely packed with premium cuts and deep flavors.", ingredients: "Ugu leaves, waterleaf, assorted meats, stockfish, crayfish, generous palm oil.", nutritional: "Calories: ~450kcal | Protein: 28g | Carbs: 14g | Fat: 38g", pairing: "Pounded Yam is mandatory here.", image: "https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?q=80&w=1200" },
      { id: "s7", name: "Banga", price: "₦1,500–₦2,000", desc: "Rich palm nut extract soup, earthy, spiced, and beautifully robust.", ingredients: "Palm nut extract, banga spices, fresh fish or meat, beletete leaves.", nutritional: "Calories: ~520kcal | Protein: 16g | Carbs: 12g | Fat: 48g", pairing: "Starch or pounded yam. Nothing less.", image: "https://images.unsplash.com/photo-1548943487-a2e4f43b4850?q=80&w=1200" }
    ]
  },
  {
    title: "Swallow",
    items: [
      { id: "sw1", name: "Eba", price: "₦300–₦500", desc: "Classic toasted cassava meal, yielding and slightly tart.", ingredients: "Cassava flakes (Garri), hot water.", nutritional: "Calories: ~380kcal | Protein: 2g | Carbs: 85g | Fat: 1g", pairing: "The universal canvas for any soup.", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1200" },
      { id: "sw2", name: "Amala", price: "₦400–₦600", desc: "Soft, dark yam flour meal, famously lightweight and smooth.", ingredients: "Yam flourlet, boiling water.", nutritional: "Calories: ~350kcal | Protein: 3g | Carbs: 80g | Fat: 0g", pairing: "Must be paired with Ewedu, Gbegiri, and Efo Riro.", image: "https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?q=80&w=1200" },
      { id: "sw3", name: "Semo", price: "₦400–₦600", desc: "Refined semolina, bright white and clean tasting.", ingredients: "Semolina flour, water.", nutritional: "Calories: ~360kcal | Protein: 10g | Carbs: 75g | Fat: 1g", pairing: "Great with Egusi or Okra.", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1200" },
      { id: "sw4", name: "Fufu", price: "₦300–₦500", desc: "Fermented cassava, dense with a distinctive tang.", ingredients: "Fermented cassava dough, water.", nutritional: "Calories: ~330kcal | Protein: 1g | Carbs: 78g | Fat: 0g", pairing: "Perfect for thick soups like Ogbono.", image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=1200" },
      { id: "sw5", name: "Pounded yam", price: "₦600–₦900", desc: "The aristocrat of swallows. Smooth, stretchy, fresh pounded white yam.", ingredients: "White yam, meticulously pounded.", nutritional: "Calories: ~400kcal | Protein: 4g | Carbs: 90g | Fat: 1g", pairing: "Pairs with premium soups: Edikaikong, Egusi, or White Soup.", image: "https://images.unsplash.com/photo-1544025162-811114b0b8c6?q=80&w=1200" }
    ]
  },
  {
    title: "Rice Dishes",
    items: [
      { id: "r1", name: "Jollof rice", price: "₦800–₦1,200", desc: "The iconic, smoky, party-style tomato and pepper spiced rice.", ingredients: "Rice, tomatoes, bell peppers, habanero, onions, bay leaf, thyme.", nutritional: "Calories: ~450kcal | Protein: 8g | Carbs: 85g | Fat: 12g", pairing: "Fried plantains, soft chicken, and a cold malt.", image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=1200" },
      { id: "r2", name: "Fried rice", price: "₦900–₦1,300", desc: "Vibrant and rich, packed with vegetables, diced liver, and a hint of curry.", ingredients: "Rice, mixed veggies, liver, curry powder, chicken stock.", nutritional: "Calories: ~420kcal | Protein: 12g | Carbs: 80g | Fat: 14g", pairing: "Best bordered with coleslaw and peppered turkey.", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1200" },
      { id: "r3", name: "White rice", price: "₦600–₦900", desc: "Long-grain rice, steamed perfectly separate and fluffy.", ingredients: "Rice, water, salt.", nutritional: "Calories: ~350kcal | Protein: 7g | Carbs: 78g | Fat: 1g", pairing: "Demands a fiery tomato stew or Ofada sauce.", image: "https://images.unsplash.com/photo-1548943487-a2e4f43b4850?q=80&w=1200" },
      { id: "r4", name: "Coconut rice", price: "₦1,000–₦1,400", desc: "Rice slow-cooked in rich coconut milk and crayfish.", ingredients: "Rice, coconut milk, crayfish, dried fish, mild peppers.", nutritional: "Calories: ~500kcal | Protein: 10g | Carbs: 70g | Fat: 22g", pairing: "Pairs beautifully with grilled fish or prawns.", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1200" },
      { id: "r5", name: "Ofada rice", price: "₦1,200–₦1,800", desc: "Distinctive, unpolished indigenous short-grain rice with a unique aroma.", ingredients: "Unpolished Ofada rice.", nutritional: "Calories: ~380kcal | Protein: 8g | Carbs: 82g | Fat: 2g", pairing: "Strictly Ayamase (designer stew) and assorted meats.", image: "https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?q=80&w=1200" }
    ]
  },
  {
    title: "Beans, Yam & Plantain",
    items: [
      { id: "b1", name: "Beans", price: "₦600–₦900", desc: "Ewa riro. Honey beans agonizingly slow-cooked into a rich, palm-oil stew.", ingredients: "Honey beans, palm oil, onions, blended peppers, crayfish.", nutritional: "Calories: ~350kcal | Protein: 22g | Carbs: 60g | Fat: 12g", pairing: "Requires soft bread or fried plantains.", image: "https://images.unsplash.com/photo-1544025162-811114b0b8c6?q=80&w=1200" },
      { id: "b2", name: "Beans + plantain", price: "₦1,200–₦1,600", desc: "The legendary combo. Rich Ewa riro flanked by sweet, caramelized dodo.", ingredients: "Honey beans, palm oil, ripe plantain, vegetable oil.", nutritional: "Calories: ~650kcal | Protein: 24g | Carbs: 95g | Fat: 25g", pairing: "Adding hard chicken completes the trinity.", image: "https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?q=80&w=1200" },
      { id: "b3", name: "Moi moi", price: "₦400–₦600", desc: "Steamed bean pudding, enriched with boiled eggs and crayfish, wrapped in traditional leaves.", ingredients: "Peeled beans, peppers, onions, egg, oil.", nutritional: "Calories: ~250kcal | Protein: 15g | Carbs: 25g | Fat: 12g", pairing: "An essential side for Jollof or Fried Rice.", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1200" },
      { id: "b4", name: "Yam porridge", price: "₦800–₦1,200", desc: "Asaro. Yam chunks simmered in a pepper and palm oil broth until partially mashed and completely delicious.", ingredients: "White yam, palm oil, crayfish, dried fish, peppers.", nutritional: "Calories: ~420kcal | Protein: 8g | Carbs: 85g | Fat: 14g", pairing: "Excellent with fried fish or stewed beef.", image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=1200" },
      { id: "b5", name: "Boiled yam + egg sauce", price: "₦1,200–₦1,600", desc: "Soft boiled yam slices served with a fiery, tomato-onion scrambled egg sauce.", ingredients: "White yam, eggs, tomatoes, onions, vegetable oil.", nutritional: "Calories: ~580kcal | Protein: 20g | Carbs: 80g | Fat: 22g", pairing: "The peak Lagos breakfast. Pair with hot tea.", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1200" }
    ]
  },
  {
    title: "Small Chops",
    items: [
      { id: "c1", name: "Puff puff", price: "₦300–₦500", desc: "Spongy, deep-fried dough balls, slightly sweet with a hint of nutmeg.", ingredients: "Flour, yeast, sugar, nutmeg, oil.", nutritional: "Calories: ~320kcal | Protein: 4g | Carbs: 45g | Fat: 14g", pairing: "Best eaten immediately with a cold soft drink.", image: "https://images.unsplash.com/photo-1548943487-a2e4f43b4850?q=80&w=1200" },
      { id: "c2", name: "Samosa", price: "₦300–₦500", desc: "Crispy pastry pockets filled with spiced minced meat and vegetables.", ingredients: "Flour, minced beef, carrots, peas, spices.", nutritional: "Calories: ~280kcal | Protein: 10g | Carbs: 25g | Fat: 16g", pairing: "The classic event starter.", image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=1200" },
      { id: "c3", name: "Spring rolls", price: "₦300–₦500", desc: "Light, shattering wrappers containing crunchy julienned vegetables.", ingredients: "Spring roll wrappers, cabbage, carrots, soy sauce.", nutritional: "Calories: ~210kcal | Protein: 4g | Carbs: 22g | Fat: 12g", pairing: "Served alongside samosas and puff puff.", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1200" },
      { id: "c4", name: "Shawarma", price: "₦2,000–₦3,000", desc: "Lagos-style shawarma loaded with seasoned chicken, sausages, and a signature creamy, spicy sauce.", ingredients: "Flatbread, chicken breast, beef sausage, cabbage, mayonnaise, ketchup, chili.", nutritional: "Calories: ~650kcal | Protein: 30g | Carbs: 50g | Fat: 35g", pairing: "A late-night staple, perfect with a cold soda.", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1200" },
      { id: "c5", name: "Suya", price: "₦1,000–₦2,000", desc: "Thinly sliced, fire-grilled beef aggressively coated in complex, peanut-based yaji spice.", ingredients: "Beef cuts, peanut powder, ginger, garlic, cayenne, onions.", nutritional: "Calories: ~380kcal | Protein: 45g | Carbs: 10g | Fat: 18g", pairing: "Raw onions, cabbage, and cold beer or malt.", image: "https://images.unsplash.com/photo-1544025162-811114b0b8c6?q=80&w=1200" }
    ]
  },
  {
    title: "Drinks",
    items: [
      { id: "d1", name: "Soft drinks", price: "₦300–₦500", desc: "Ice cold carbonated classics.", ingredients: "Carbonated water, sugar, flavorings.", nutritional: "Calories: ~140kcal | Protein: 0g | Carbs: 39g | Fat: 0g", pairing: "Pairs with everything, especially Small Chops.", image: "https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?q=80&w=1200" },
      { id: "d2", name: "Malt", price: "₦500–₦700", desc: "Rich, dark, non-alcoholic malt beverage.", ingredients: "Water, sorghum, barley malt, caramel.", nutritional: "Calories: ~220kcal | Protein: 2g | Carbs: 52g | Fat: 0g", pairing: "The ultimate companion to Jollof and Snail.", image: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1200" },
      { id: "d3", name: "Zobo", price: "₦300–₦500", desc: "Chilled hibiscus tea brewed with ginger and cloves, naturally vibrant.", ingredients: "Hibiscus leaves, ginger, cloves, pineapple rind.", nutritional: "Calories: ~80kcal | Protein: 0g | Carbs: 20g | Fat: 0g", pairing: "A refreshing palate cleanser for rich Soups.", image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1200" },
      { id: "d4", name: "Smoothies", price: "₦1,500–₦2,500", desc: "Freshly blended seasonal fruits.", ingredients: "Pineapple, watermelon, banana, sometimes milk/yogurt.", nutritional: "Calories: ~180kcal | Protein: 2g | Carbs: 42g | Fat: 1g", pairing: "Perfect morning pairing or post-gym refreshment.", image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=1200" }
    ]
  }
];

// Stored but not displayed as requested
const hiddenCombos: MenuItem[] = [
  { id: "c1", name: "The Trinity", price: "₦3,500", desc: "Jollof Rice, Fried Rice, Soft Chicken, and Caramelized Dodo.", ingredients: "Rice, peppers, spices, chicken, plantain, vegetable oil.", nutritional: "Calories: ~850kcal", pairing: "The ultimate celebration meal.", image: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=1200" },
  { id: "c2", name: "The Designer Trio", price: "₦4,000", desc: "Ofada Rice, Ayamase Stew (Designer Stew), Assorted Meat, and Boiled Egg.", ingredients: "Ofada rice, green peppers, palm oil, locust beans, assorted meats, egg.", nutritional: "Calories: ~720kcal", pairing: "For the sophisticated palate.", image: "https://images.unsplash.com/photo-1594041680534-e8c8cdebd659?q=80&w=1200" },
  { id: "c3", name: "Abula Masterpiece", price: "₦3,000", desc: "Amala, Gbegiri (Bean Soup), Ewedu (Jute Leaves), and Assorted Meat.", ingredients: "Yam flour, beans, jute leaves, palm oil, locust beans, assorted meats.", nutritional: "Calories: ~600kcal", pairing: "The heartbeat of Lagos.", image: "https://images.unsplash.com/photo-1544025162-811114b0b8c6?q=80&w=1200" }
];

export default function MenuPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pdpWrapperRef = useRef<HTMLDivElement>(null);
  
  // State to hold the currently selected item. null means the default "THE MENU" view.
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // 400ms organic slide up easing for each category on Right side
      gsap.fromTo('.menu-section', 
        { opacity: 0, y: 40 }, 
        { opacity: 1, y: 0, duration: 1.2, stagger: 0.15, ease: 'power3.out' }
      );
      
      // Default Left Side title animation
      gsap.fromTo('.menu-title-default',
        { opacity: 0, x: -30 },
        { opacity: 1, x: 0, duration: 1, ease: 'power2.out'}
      );
    }, containerRef.current);

    return () => ctx.revert();
  }, []);

  // When activeItem changes, we run a small animation to fade in the new PDP content.
  useEffect(() => {
    if (activeItem && pdpWrapperRef.current) {
      gsap.fromTo(pdpWrapperRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }
      );
    }
  }, [activeItem]);

  return (
    // Fixed screen height, hidden overflow. 
    // Left and Right columns will handle their own vertical scrolling.
    <div ref={containerRef} className="h-screen w-full flex bg-[#EBE6DF] overflow-hidden fixed inset-0">
      
      {/* 
        LEFT SIDE (PDP / The Details) 
        Fixed width roughly 40%, custom scrollbar.
        Independent scroll container.
      */}
      <div className="w-[45%] h-full overflow-y-auto border-r border-[#252422]/20 relative hide-scrollbar p-12 pr-16 bg-[#EBE6DF]">
        
        {/* DEFAULT VIEW: Shown when no item is selected */}
        <div className={`absolute inset-12 pr-16 transition-opacity duration-500 ${activeItem ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
          <div className="flex flex-col pt-12 h-full">
            <h1 className="menu-title-default text-6xl md:text-8xl font-sans font-bold uppercase mb-16 tracking-tighter text-[#252422]">
              The<br />Menu.
            </h1>
            <div className="relative w-full flex-grow border border-[#252422] grayscale hover:grayscale-0 transition-all duration-700 hidden md:block group overflow-hidden">
              <Image 
                src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=1000"
                alt="Kitchen prep"
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                unoptimized
              />
              <div className="absolute inset-0 bg-[#EBE6DF]/20 group-hover:bg-transparent transition-colors duration-700 mix-blend-overlay" />
            </div>
          </div>
        </div>

        {/* ACTIVE ITEM PDP VIEW */}
        <div 
          ref={pdpWrapperRef}
          className={`w-full flex-col pt-12 pb-24 transition-opacity duration-500 ${!activeItem ? 'opacity-0 pointer-events-none absolute' : 'opacity-100 relative'}`}
        >
          {activeItem && (
            <>
              {/* PDP Image Wrapper */}
              <div className="relative w-full aspect-square border border-[#252422] overflow-hidden mb-12">
                <Image 
                  src={activeItem.image}
                  alt={activeItem.name}
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>

              {/* Title & Price Header */}
              <div className="mb-10 pb-6 border-b border-[#252422]/20">
                <h1 className="text-4xl lg:text-5xl font-sans font-bold uppercase tracking-tight text-[#252422] mb-4">
                  {activeItem.name}
                </h1>
                <p className="font-mono text-xl text-[#9F4F3B]">
                  {activeItem.price}
                </p>
              </div>

              {/* PDP Sections */}
              <div className="flex flex-col gap-10">
                {/* Description */}
                <div>
                  <h3 className="font-mono text-xs tracking-widest uppercase mb-3 text-[#252422]/50">The Profile</h3>
                  <p className="font-serif text-2xl text-[#252422] italic leading-relaxed">
                    {activeItem.desc}
                  </p>
                </div>

                {/* Grid for Ingredients & Nutrition */}
                <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-mono text-xs tracking-widest uppercase mb-3 text-[#252422]/50">Ingredients</h3>
                    <p className="font-sans text-sm text-[#252422] leading-loose">
                      {activeItem.ingredients}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-xs tracking-widest uppercase mb-3 text-[#252422]/50">Nutritional Facts</h3>
                    <p className="font-sans text-sm text-[#252422] leading-loose">
                      {activeItem.nutritional}
                    </p>
                  </div>
                </div>

                {/* Pairing Rules */}
                <div className="pt-6 border-t border-[#252422]/20">
                    <h3 className="font-mono text-xs tracking-widest uppercase mb-3 text-[#252422]/50">Pairing Rules</h3>
                    <p className="font-sans text-base font-medium text-[#9F4F3B]">
                      {activeItem.pairing}
                    </p>
                </div>
              </div>
            </>
          )}
        </div>

      </div>

      {/* 
        RIGHT SIDE (The List) 
        Takes remaining width. 
        Independent scroll container.
      */}
      <div className="w-[55%] h-full overflow-y-auto hide-scrollbar p-12 pl-16 bg-[#EBE6DF]">
        <div className="flex flex-col pt-12 pb-32 gap-20 max-w-3xl">
          {menuSections.map((section, idx) => (
            <div key={`sec-${idx}`} className="menu-section w-full">
              <h2 className="font-mono text-sm tracking-widest uppercase mb-10 text-[#9F4F3B] sticky top-0 bg-[#EBE6DF] py-2 z-10 border-b border-[#252422]">
                Section / {section.title}
              </h2>
              
              <div className="flex flex-col w-full">
                {section.items.map((item, itemIdx) => {
                  const isActive = activeItem?.id === item.id;
                  return (
                    <button 
                      key={`item-${itemIdx}`} 
                      onClick={() => setActiveItem(item)}
                      className={`flex justify-between items-end w-full group text-left border-b border-[#252422]/10 pb-6 mb-6 cursor-pointer transition-all duration-300
                        ${isActive ? 'pl-4 border-l-4 border-l-[#9F4F3B] opacity-100' : 'hover:pl-4 hover:border-l-4 hover:border-l-[#252422]/30 opacity-70 hover:opacity-100'}`}
                    >
                      <div className="flex flex-col w-[75%] pr-4">
                        <span className={`font-sans font-bold text-2xl uppercase tracking-wide transition-colors
                          ${isActive ? 'text-[#9F4F3B]' : 'text-[#252422] group-hover:text-[#9F4F3B]'}`}>
                          {item.name}
                        </span>
                        {/* Brief preview description for list side */}
                        <span className="font-serif text-lg text-[#252422]/70 italic mt-2 line-clamp-1">
                          {item.desc}
                        </span>
                      </div>
                      <div className="w-[20%] text-right font-mono text-lg text-[#252422]">
                         {item.price}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
