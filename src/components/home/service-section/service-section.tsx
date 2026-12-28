import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import * as motion from "framer-motion/client";
import { HeadingText } from "@/components/shared/heading-text";
import type { SiteContent } from "@/lib/content/schema";
import { serviceIcons } from "./service-icons";

const ServiceSection = ({ content }: { content: SiteContent["services"] }) => {
  return (
    <motion.div
      id="services"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
    >
      <motion.div className="container mx-auto px-4 flex flex-col gap-y-10   py-10 md:py-15">
        <div>
          <h2 className="text-5xl font-extrabold uppercase text-center">
            <HeadingText heading={content.heading} />
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {content.items.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            return (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full bg-brand-secondary/10 hover:shadow-lg transition-all gap-2 hover:scale-101 border border-brand-secondary/10 p-4">
                <CardHeader className="p-2">
                  <div className="flex items-center space-x-4">
                    <div className="p-2 bg-brand-secondary/10 rounded-lg">
                      <Icon className="h-6 w-6 text-brand-secondary" />
                    </div>
                    <CardTitle className="text-xl text-brand-secondary font-medium uppercase">
                      {service.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-xl text-muted-foreground">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </motion.div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ServiceSection;
