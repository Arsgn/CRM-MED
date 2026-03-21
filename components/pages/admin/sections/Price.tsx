"use client";
import { FC, useState, useRef, useEffect } from "react";
import scss from "./Price.module.scss";
import { useGetPrices } from "@/api/price";

interface Service {
  name: string;
  price: string;
}

interface Category {
  id: number;
  name: string;
  services: Service[];
}

interface PriceRes {
  success: boolean;
  data: Category[];
}

const ChevronIcon: FC = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

interface AccordionItemProps {
  category: Category;
  defaultOpen?: boolean;
}

const AccordionItem: FC<AccordionItemProps> = ({
  category,
  defaultOpen = false,
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const servicesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (servicesRef.current) {
      servicesRef.current.style.maxHeight = isOpen
        ? `${servicesRef.current.scrollHeight}px`
        : "0px";
    }
  }, [isOpen]);

  return (
    <div className={scss.category}>
      <div
        className={`${scss.categoryHeader} ${isOpen ? scss.open : ""}`}
        onClick={() => setIsOpen(!isOpen)}
      >
        <div className={scss.icon}>
          <ChevronIcon />
        </div>
        <span className={scss.categoryName}>{category.name}</span>
      </div>

      <div
        ref={servicesRef}
        className={`${scss.services} ${isOpen ? scss.visible : ""}`}
      >
        {category.services.map((service, idx) => (
          <div key={idx} className={scss.serviceRow}>
            <span className={scss.serviceName}>{service.name}</span>
            <span className={scss.servicePrice}>{service.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

const Price: FC = () => {
  const { data, isLoading } = useGetPrices();

  const categories: Category[] = (data?.data ?? []).map((category) => ({
    id: category.id,
    name: category.name,
    services: category.services.map((s) => ({
      name: s.name,
      price: `${s.price.toLocaleString("ru")} сом`,
    })),
  }));

  return (
    <section className={scss.Price}>
      <div className="container">
        <div className={scss.content}>
          <h2 className={scss.title}>Прайс лист</h2>

          {isLoading ? (
            <div className={scss.loading}>Загрузка...</div>
          ) : (
            <div className={scss.list}>
              {categories.map((category, index) => (
                <AccordionItem
                  key={category.id}
                  category={category}
                  defaultOpen={index === 0}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Price;
