import { Helmet } from 'react-helmet-async';

const Meta = ({ title, description, keywords }) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name='description' content={description} />
      <meta name='keyword' content={keywords} />
    </Helmet>
  );
};

Meta.defaultProps = {
  title: 'Welcome To DressBoutique',
  description: 'We sell the best dresses for every occasion',
  keywords: 'dresses, buy dresses, fashion, women dresses, elegant dresses',
};

export default Meta;
