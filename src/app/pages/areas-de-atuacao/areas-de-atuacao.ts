import { Component } from '@angular/core';
import { Container } from '../../components/container/container';
import { PageHeader } from '../../components/page-header/page-header';

interface Topic {
  title: string;
  description: string;
}

interface AreaSection {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  topics: Topic[];
}

@Component({
  selector: 'app-areas-de-atuacao',
  imports: [Container, PageHeader],
  templateUrl: './areas-de-atuacao.html',
  styleUrl: './areas-de-atuacao.scss',
})
export class AreasDeAtuacao {
  protected readonly areas: AreaSection[] = [
    {
      id: 'imobiliario',
      title: 'Direito Imobiliário',
      description:
        'Ramo do direito privado que disciplina relações envolvendo propriedade, posse, locação, compra e venda de imóveis e demais questões patrimoniais imobiliárias.',
      imageUrl: '/images/bg-imobiliario.jpg',
      topics: [
        {
          title: 'Segurança jurídica em transações',
          description:
            'Análise documental, due diligence e revisão contratual para reduzir riscos em compra, venda e locação.',
        },
        {
          title: 'Locação e despejo',
          description:
            'Elaboração e revisão de contratos, cobrança de aluguéis e encargos, ações de despejo e indenizações.',
        },
        {
          title: 'Alienação fiduciária e inadimplência',
          description:
            'Atuação em purgação de mora, consolidação de propriedade e execução por inadimplência.',
        },
        {
          title: 'Usucapião e regularização',
          description:
            'Usucapião judicial e extrajudicial, regularização fundiária e reconhecimento de propriedade.',
        },
        {
          title: 'Distratos e atraso na entrega de chaves',
          description:
            'Assessoria em rescisões contratuais, multas, indenizações por danos morais e materiais.',
        },
      ],
    },
    {
      id: 'condominial',
      title: 'Direito Condominial',
      description:
        'Assessoria para síndicos, conselhos e condôminos em gestão condominial, prevenção de conflitos e representação judicial.',
      imageUrl: '/images/bg-condominial.jpg',
      topics: [
        {
          title: 'Orientação preventiva',
          description:
            'Suporte técnico a síndicos, conselho e funcionários para redução de passivos e decisões mais seguras.',
        },
        {
          title: 'Conflitos internos',
          description:
            'Atuação em impugnação de assembleias, destituição de síndico, conflitos de convivência e vagas.',
        },
        {
          title: 'Convenção, regimento e contratos',
          description:
            'Revisão de convenção, regimento interno e contratos com fornecedores e prestadores de serviço.',
        },
        {
          title: 'Cobrança condominial',
          description:
            'Cobrança extrajudicial e judicial de créditos condominiais com condução estratégica das medidas cabíveis.',
        },
        {
          title: 'LGPD em condomínios',
          description:
            'Adequação do tratamento de dados pessoais de condôminos, visitantes, funcionários e fornecedores.',
        },
      ],
    },
    {
      id: 'trabalhista',
      title: 'Direito do Trabalho',
      description:
        'Atuação consultiva e contenciosa para proteção de direitos e orientação jurídica ao longo de toda a relação trabalhista.',
      imageUrl: '/images/bg-trabalho.jpg',
      topics: [
        {
          title: 'Proteção integral de direitos',
          description:
            'Análise de rescisões, jornada, verbas e demais obrigações para resguardar interesses das partes.',
        },
        {
          title: 'Assessoria estratégica',
          description:
            'Orientação cautelosa para decisões fundamentadas, com foco preventivo e redução de litígios.',
        },
        {
          title: 'Negociação e defesa técnica',
          description:
            'Condução de negociações equilibradas e representação robusta em demandas judiciais.',
        },
        {
          title: 'Relações trabalhistas em condomínios',
          description:
            'Consultoria e defesa de condomínios em ações trabalhistas com foco em mitigação de impacto financeiro.',
        },
      ],
    },
    {
      id: 'consumidor',
      title: 'Direito do Consumidor',
      description:
        'Atuação para equilibrar relações de consumo e proteger direitos frente a abusos e falhas de fornecedores.',
      imageUrl: '/images/bg-consumidor.png',
      topics: [
        {
          title: 'Negativação e cobranças indevidas',
          description:
            'Atuação em CPF negativado indevidamente, cobrança após cancelamento e cobranças não reconhecidas.',
        },
        {
          title: 'Serviços não contratados',
          description:
            'Medidas para cessar cobranças e responsabilizar fornecedores por práticas abusivas.',
        },
        {
          title: 'Atraso e defeito em produtos',
          description:
            'Ações para reparação por atraso na entrega e vício de produto, inclusive danos materiais e morais.',
        },
        {
          title: 'Bloqueio de linha e TOI',
          description:
            'Defesa do consumidor em bloqueio injustificado de linha telefônica e cobranças indevidas de energia (TOI).',
        },
      ],
    },
  ];
}
