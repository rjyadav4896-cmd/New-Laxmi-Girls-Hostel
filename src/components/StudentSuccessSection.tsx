import { useCallback, useEffect, useRef, useState } from "react";
import prakritiDulalImage from "../assets/hstl_013/prakriti-dulal.png";
import successMedicalImage from "../assets/hstl_013/subidha-success-medical-thumb.png";
import successEngineeringImage from "../assets/hstl_013/success-engineering.png";
import successTopperImage from "../assets/hstl_013/success-topper.png";

type SuccessCategory = {
  label: string;
  count: string;
  image?: string;
  imagePosition?: string;
  flag?: "australia" | "usa";
};

const testimonials = [
  {
    photo: prakritiDulalImage,
    photoPosition: "50% 30%",
    name: "Prakriti Dulal",
    college: "Australia",
    rank: "Visa Grant",
    exam: "International study",
    quote:
      "Prakriti Dulal received an Australia visa grant while connected with New Laxmi Girls Hostel.",
  },
];

const successCategories: SuccessCategory[] = [
  {
    label: "Medical",
    count: "1 Selection",
    image: successMedicalImage,
    imagePosition: "50% 36%",
  },
  {
    label: "Engineering",
    count: "12 Selections",
    image: successEngineeringImage,
    imagePosition: "50% 35%",
  },
  {
    label: "Australia",
    count: "10 Selections",
    flag: "australia",
  },
  {
    label: "USA",
    count: "10 Selections",
    flag: "usa",
  },
  {
    label: "CCRC Topper",
    count: "2 Students",
    image: successTopperImage,
    imagePosition: "50% 30%",
  },
];

function FlagBadge({ flag }: { flag: NonNullable<SuccessCategory["flag"]> }) {
  if (flag === "usa") {
    return (
      <div className="relative h-full w-full overflow-hidden bg-white" aria-label="USA flag">
        {Array.from({ length: 7 }).map((_, index) => (
          <div
            key={index}
            className="absolute left-0 h-[7.7%] w-full bg-red-600"
            style={{ top: `${index * 15.4}%` }}
          />
        ))}
        <div className="absolute left-0 top-0 h-[53.8%] w-[48%] bg-blue-900">
          <div className="grid h-full w-full grid-cols-4 grid-rows-3 gap-1 p-2">
            {Array.from({ length: 12 }).map((_, index) => (
              <span key={index} className="rounded-full bg-white" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="relative h-full w-full overflow-hidden bg-blue-700"
      aria-label="Australia flag"
    >
      <div className="absolute left-0 top-0 h-[52%] w-[54%] overflow-hidden bg-blue-900">
        <div className="absolute left-1/2 top-0 h-full w-3 -translate-x-1/2 bg-white" />
        <div className="absolute left-0 top-1/2 h-3 w-full -translate-y-1/2 bg-white" />
        <div className="absolute left-1/2 top-0 h-full w-1.5 -translate-x-1/2 bg-red-600" />
        <div className="absolute left-0 top-1/2 h-1.5 w-full -translate-y-1/2 bg-red-600" />
        <div className="absolute -left-5 top-1/2 h-2 w-[145%] -translate-y-1/2 rotate-[32deg] bg-white" />
        <div className="absolute -left-5 top-1/2 h-2 w-[145%] -translate-y-1/2 -rotate-[32deg] bg-white" />
        <div className="absolute -left-5 top-1/2 h-1 w-[145%] -translate-y-1/2 rotate-[32deg] bg-red-600" />
        <div className="absolute -left-5 top-1/2 h-1 w-[145%] -translate-y-1/2 -rotate-[32deg] bg-red-600" />
      </div>
      <div className="absolute left-[56%] top-[58%] h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white" />
      <div className="absolute right-4 top-4 h-3 w-3 rounded-full bg-white" />
      <div className="absolute bottom-5 right-8 h-2.5 w-2.5 rounded-full bg-white" />
      <div className="absolute bottom-10 right-3 h-2 w-2 rounded-full bg-white" />
    </div>
  );
}

export default function StudentSuccessSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const transitionTimer = useRef<number | null>(null);
  const activeTestimonial = testimonials[activeIndex];

  const showTestimonial = useCallback(
    (nextIndex: number) => {
      if (nextIndex === activeIndex) return;

      if (transitionTimer.current) {
        window.clearTimeout(transitionTimer.current);
      }

      setIsVisible(false);
      transitionTimer.current = window.setTimeout(() => {
        setActiveIndex(nextIndex);
        window.requestAnimationFrame(() => setIsVisible(true));
      }, 180);
    },
    [activeIndex],
  );

  const showNextTestimonial = useCallback(() => {
    showTestimonial((activeIndex + 1) % testimonials.length);
  }, [activeIndex, showTestimonial]);

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      showTestimonial((activeIndex + 1) % testimonials.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [activeIndex, isPaused, showTestimonial]);

  useEffect(() => {
    return () => {
      if (transitionTimer.current) {
        window.clearTimeout(transitionTimer.current);
      }
    };
  }, []);

  return (
    <section id="success" className="scroll-mt-16 bg-orange-50 py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-center text-sm font-bold uppercase tracking-wide text-orange-700">
          Topper Stories
        </h2>

        <div className="mx-auto grid max-w-5xl grid-cols-2 gap-5 text-center sm:grid-cols-3 sm:gap-8 lg:grid-cols-5 lg:gap-7">
          {successCategories.map((category) => (
            <div
              key={category.label}
              className="flex min-w-0 flex-col items-center"
            >
              <div className="h-20 w-20 overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-md ring-2 ring-orange-100 sm:h-24 sm:w-24">
                {category.flag ? (
                  <FlagBadge flag={category.flag} />
                ) : (
                  <img
                    src={category.image}
                    alt={`${category.label} success`}
                    style={{ objectPosition: category.imagePosition }}
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
              <div className="mt-3 text-sm font-black uppercase leading-5 text-slate-950 sm:text-base">
                {category.label}
              </div>
              <div className="text-xs font-bold leading-5 text-slate-600 sm:text-sm">
                ({category.count})
              </div>
            </div>
          ))}
        </div>

        <div
          className="relative mx-auto mt-8 min-h-[188px] max-w-[888px] cursor-pointer rounded-2xl bg-white px-6 py-8 shadow-xl ring-1 ring-slate-200 sm:h-[188px] sm:py-6"
          onClick={showNextTestimonial}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className={`flex flex-col gap-4 pr-2 transition-all duration-300 ease-out sm:flex-row sm:items-start sm:gap-5 sm:pr-16 ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-3 opacity-0"
            }`}
          >
            <div className="h-16 w-16 flex-none overflow-hidden rounded-full bg-slate-100 ring-1 ring-slate-200">
              <img
                src={activeTestimonial.photo}
                alt={`${activeTestimonial.name} testimonial`}
                style={{ objectPosition: activeTestimonial.photoPosition }}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="min-w-0">
              <blockquote className="max-w-[690px] text-base font-medium italic leading-7 text-slate-700">
                "{activeTestimonial.quote}"
              </blockquote>

              <div className="mt-5 text-base font-bold leading-6 text-orange-950">
                {activeTestimonial.name}
              </div>

              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm font-semibold leading-5 text-slate-600">
                <span>{activeTestimonial.college}</span>
                <span aria-hidden="true">{"\u00B7"}</span>
                <span className="text-orange-700">
                  {activeTestimonial.rank}
                </span>
                <span aria-hidden="true">{"\u00B7"}</span>
                <span>{activeTestimonial.exam}</span>
              </div>
            </div>
          </div>

          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-2">
            {testimonials.map((testimonial, index) => {
              const isActive = index === activeIndex;

              return (
                <button
                  key={testimonial.name}
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    showTestimonial(index);
                  }}
                  aria-label={`Show ${testimonial.name}'s testimonial`}
                  aria-current={isActive}
                  className={`h-2 w-2 rounded-full transition-colors duration-300 ${
                    isActive ? "bg-orange-700" : "bg-slate-300"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
