import { FunctionComponent } from "react";
import Container from "@rubin-epo/epo-react-lib/Container";
import Grid from "@rubin-epo/epo-react-lib/Grid";
import type { PageData } from "@/components/shapes";
import PageHeader from "@/components/atomic/PageHeader";
import Tile from "@/components/atomic/Tile";
import ContentBlockFactory from "@/components/molecules/ContentBlockFactory";
import { fallbackLng } from "@/lib/i18n/settings";
import styles from "./styles.module.css";

export interface HomePageTemplateProps {
  data: PageData;
  locale?: string;
}

const HomePageTemplate: FunctionComponent<HomePageTemplateProps> = ({
  data: { id, title, description, contentBlocks = [] },
  locale = fallbackLng,
}) => {
  const isSpanish = locale === "es";

  return (
    <Container className={styles.homeContainer}>
      <PageHeader
        variant="hero"
        eyebrow={
          isSpanish
            ? "Observatorio Vera C. Rubin de NSF–DOE"
            : "NSF–DOE Vera C. Rubin Observatory"
        }
        title={title}
        description={description}
      />
      {contentBlocks.map((block) => {
        if (!block.id || !block.typeHandle) return null;
        return (
          <ContentBlockFactory
            key={block.id}
            type={block.typeHandle}
            data={block}
            pageId={id}
          />
        );
      })}
      <div className={styles.grid}>
        <Grid columns={3} tablet={2} showFeature={false}>
          <Tile
            isFeature
            pretitle={isSpanish ? "Explorar" : "Explore"}
            title={
              isSpanish ? "Acerca del Observatorio" : "About Rubin Observatory"
            }
            text={
              isSpanish
                ? "Conozca la historia, la misión y la colaboración detrás de Rubin."
                : "Discover the history, mission, and international collaboration behind Rubin."
            }
            link={isSpanish ? "/es/about" : "/about"}
            footer={{ button: isSpanish ? "Leer más" : "Read more" }}
          />
          <Tile
            pretitle={isSpanish ? "Ciencia" : "Science"}
            title={isSpanish ? "Objetivos científicos" : "Science Goals"}
            text={
              isSpanish
                ? "Materia oscura, energía oscura, catálogo del Sistema Solar y el cielo transitorio."
                : "Dark matter, dark energy, cataloguing the Solar System, and the transient optical sky."
            }
            link={
              isSpanish ? "/es/explore/science-goals" : "/explore/science-goals"
            }
            footer={{ button: isSpanish ? "Leer más" : "Read more" }}
          />
          <Tile
            pretitle={isSpanish ? "Educación" : "Education"}
            title={
              isSpanish
                ? "Investigaciones educativas"
                : "Classroom Investigations"
            }
            text={
              isSpanish
                ? "Experiencias interactivas gratuitas basadas en datos astronómicos reales."
                : "Free interactive investigations powered by real Rubin astronomy data."
            }
            link={isSpanish ? "/es/education" : "/education"}
            footer={{ button: isSpanish ? "Leer más" : "Read more" }}
          />
        </Grid>
      </div>
    </Container>
  );
};

HomePageTemplate.displayName = "Template.HomePage";

export default HomePageTemplate;
