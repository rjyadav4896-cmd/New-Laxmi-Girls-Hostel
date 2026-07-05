import { motion } from "motion/react";
import {
  Bike,
  GlassWater,
  BrushCleaning,
  Shirt,
  Sparkles,
  Sun,
  Users,
  PlugZap,
  Columns3,
  CalendarCheck,
} from "lucide-react";
import facilityImage from "../assets/hstl_013/main-building.jpg";

export default function FacilitiesSection() {
  const available = [
    {
      icon: GlassWater,
      name: "Drinking water",
      description: "Hot and cold drinking water available.",
    },
    {
      icon: Shirt,
      name: "Laundry",
      description: "Laundry service includes 3 pairs a week.",
    },
    {
      icon: Sparkles,
      name: "Study space",
      description: "There is no separate study area listed.",
    },
    {
      icon: PlugZap,
      name: "Electric items",
      description: "Iron is allowed; fan is available on extra payment.",
    },
    {
      icon: Columns3,
      name: "Essentials",
      description: "Students should bring bedsheet, pillow, cover, and blanket.",
    },
    {
      icon: Bike,
      name: "Parking",
      description: "Two and four-wheeler parking available.",
    },
    {
      icon: Sun,
      name: "Terrace access",
      description: "Open space to study or spend time.",
    },
    {
      icon: Sparkles,
      name: "Bathroom cleaning",
      description: "Bathrooms are cleaned regularly.",
    },
    {
      icon: Users,
      name: "Parent visits",
      description: "Students can meet parents inside the hostel.",
    },
    {
      icon: BrushCleaning,
      name: "Room responsibility",
      description: "Room cleaning is handled by students.",
    },
    {
      icon: CalendarCheck,
      name: "Festival availability",
      description: "Hostel closes for 1 week during Dashain.",
    },
  ];

  return (
    <section
      id="facilities"
      className="scroll-mt-16 bg-gradient-to-b from-white via-orange-50 to-white py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.35fr] lg:items-start">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-24"
          >
            <p className="text-sm font-bold uppercase tracking-wide text-orange-700">
              Facilities
            </p>
            <h2 className="mt-2 text-3xl font-bold leading-tight text-orange-950 md:text-4xl">
              Services that matter every week
            </h2>
            <p className="mt-3 text-base leading-7 text-slate-600">
              From daily essentials and clean shared spaces to parking, terrace
              access, hot and cold water, and parent visits, every facility is
              thoughtfully arranged around students' routines and comfort.
            </p>
            <figure className="group relative mt-5 overflow-hidden rounded-lg bg-orange-950 shadow-xl">
              <img
                src={facilityImage}
                alt="New Laxmi Girls Hostel building"
                className="h-64 w-full object-cover opacity-90 transition duration-700 group-hover:scale-105 sm:h-72 lg:h-[340px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-orange-950/90 via-orange-950/25 to-transparent" />
              <figcaption className="absolute bottom-0 left-0 right-0 p-5">
                <span className="inline-flex items-center gap-2 rounded-lg bg-white/15 px-3 py-2 text-sm font-bold text-white backdrop-blur">
                  <Sun className="h-4 w-4 text-amber-200" />
                  Terrace Access
                </span>
                <p className="mt-3 max-w-sm text-lg font-bold leading-tight text-white">
                  A practical hostel setting close to colleges and daily essentials.
                </p>
              </figcaption>
            </figure>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            {available.map((facility, index) => {
              const Icon = facility.icon;
              return (
                <motion.div
                  key={facility.name}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="group flex min-h-[116px] items-start gap-3 rounded-lg border border-slate-200 bg-white p-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl"
                >
                  <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-orange-50 text-orange-700 transition duration-300 group-hover:bg-orange-600 group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold leading-tight text-orange-950">
                      {facility.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-6 text-slate-600">
                      {facility.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
