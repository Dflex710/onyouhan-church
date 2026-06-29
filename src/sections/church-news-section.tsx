import { ChurchNewsCard } from "@/components/church-news/church-news-card";
import { Reveal } from "@/components/common/reveal";
import { churchNews } from "@/lib/site-data";

export function ChurchNewsSection() {
  return (
    <section id="church-news" className="bg-background py-20 md:py-32">
      <div className="container-1280">
        <Reveal className="max-w-2xl">
          <p className="text-primary text-sm font-bold tracking-[0.24em]">
            CHURCH NEWS
          </p>
          <h2 className="mt-3 text-3xl font-bold md:text-4xl">
            온유한 교회의 소식
          </h2>
          <p className="text-muted-foreground mt-5 leading-8">
            온유한 교회의 최근 소식과
            <br />
            함께 나누고 싶은 이야기를 전합니다.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {churchNews.map((news, index) => (
            <Reveal key={news.title} delay={0.08 + index * 0.08}>
              <ChurchNewsCard news={news} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
