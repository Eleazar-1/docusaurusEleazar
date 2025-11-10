import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Easy to Use',
    Svg: require('@site/static/img/CTDvkA8UwAAdJg5.svg').default,
    description: (
      <>
        Docusaurus ha sigut disenyat el per els alumnes inteligents de 
        1 de DAW.
      </>
    ),
  },
  {
    title: 'Focus on What Matters',
    Svg: require('@site/static/img/SVG_logo.svg').default,
    description: (
      <>
        Docusaurus te evita faena a l'hora de creació de la teua primera
        pagina personal.
      </>
    ),
  },
  {
    title: 'Powered by React',
    Svg: require('@site/static/img/super_mario.svg').default,
    description: (
      <>
        Evita l'us de React gracies a Docusaurus.
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
