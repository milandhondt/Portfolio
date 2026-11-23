import ProjectList from '../components/Projects/ProjectList';
import CurrentProject from '../components/Projects/CurrentProject';

const ProjectPage = () => {
  return (
    <>
      <CurrentProject
        title={'een eigen React Native-app rond verjaardagsfeestjes'}
        text={[
          'Ik werk aan een mobiele applicatie waarmee het organiseren',
          'en bijhouden van verjaardagsfeestjes makkelijker wordt.',
        ].join(' ')}
      />
      <div className="bg-[#333333]">
        <ProjectList duo={false} />
      </div>
    </>
  );
};
export default ProjectPage;