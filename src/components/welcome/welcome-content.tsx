import { HeartHandshake, Sparkles, Users } from "lucide-react";
import { Reveal } from "@/components/common/reveal";
import { churchIdentity } from "@/lib/site-data";

const icons = [Users, HeartHandshake, Sparkles];

export function WelcomeContent() {
  return (
    <div>
      <Reveal>
        <p className="text-primary text-sm font-bold tracking-[0.24em]">
          WELCOME
        </p>
        <h2 className="mt-3 text-3xl font-bold md:text-4xl">
          한 가족처럼
          <br />
          서로를 환대하는 교회입니다
        </h2>
        <p className="text-muted-foreground mt-5 leading-8">
          크고 화려한 것보다 따뜻한 한마디, 한 끼의 식사, 함께 보내는 시간을
          소중히 여깁니다. 신앙의 속도는 각자 다르지만, 온유한 교회에서는
          혼자 걷지 않습니다.
        </p>
      </Reveal>

      <ul className="mt-9 space-y-6">
        {churchIdentity.map((point, index) => {
          const Icon = icons[index];

          return (
            <Reveal key={point.title} delay={0.08 + index * 0.08}>
              <li className="flex gap-4">
                <div className="bg-muted text-primary flex h-11 w-11 shrink-0 items-center justify-center rounded-full">
                  <Icon size={20} aria-hidden="true" />
                </div>
                <div>
                  <p className="font-bold">{point.title}</p>
                  <p className="text-muted-foreground mt-1 leading-7">
                    {point.description}
                  </p>
                </div>
              </li>
            </Reveal>
          );
        })}
      </ul>
    </div>
  );
}
