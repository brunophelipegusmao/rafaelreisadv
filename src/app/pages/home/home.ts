import { Component } from '@angular/core';
import { Container } from '../../components/container/container';
import { HeroSection } from '../../components/hero-section/hero-section';
import { PracticeAreaCard } from '../../components/practice-area-card/practice-area-card';
import { HighlightCard } from '../../components/highlight-card/highlight-card';

interface AreaItem {
  title: string;
  description: string;
}

interface HighlightItem {
  title: string;
  description: string;
}

@Component({
  selector: 'app-home',
  imports: [Container, HeroSection, PracticeAreaCard, HighlightCard],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly practiceAreas: AreaItem[] = [
    {
      title: 'Direito Imobiliário',
      description:
        'Atuação em locações, compra e venda de imóveis, due diligence, usucapião, distratos e execução por inadimplência.',
    },
    {
      title: 'Direito Condominial',
      description:
        'Assessoria a síndicos e condomínios em conflitos internos, assembleias, convenções, regimentos e cobrança de créditos.',
    },
    {
      title: 'Direito do Trabalho',
      description:
        'Consultoria e contencioso trabalhista com orientação estratégica e defesa técnica em demandas individuais e condominiais.',
    },
    {
      title: 'Direito do Consumidor',
      description:
        'Atuação em negativação indevida, cobranças indevidas, atrasos de entrega, serviços não contratados e vícios de produto.',
    },
  ];

  protected readonly highlights: HighlightItem[] = [
    {
      title: 'Atendimento personalizado',
      description:
        'Cada caso é tratado de forma individual, com comunicação clara e acompanhamento próximo.',
    },
    {
      title: 'Segurança jurídica',
      description:
        'Atuação preventiva e estratégica para reduzir riscos e proteger patrimônio e direitos.',
    },
    {
      title: 'Transparência e compromisso',
      description:
        'Condução ética e responsável, com foco em soluções técnicas e juridicamente consistentes.',
    },
  ];
}
