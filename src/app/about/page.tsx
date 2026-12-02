// 정적 소개 페이지, 외부 데이터 없음.
export default function AboutPage() {
  return (
    <div className="flex flex-col gap-10">
      <h1 className="font-heading text-2xl font-semibold">About</h1>

      <section className="flex flex-col gap-4 text-sm leading-relaxed text-muted-foreground">
        <p>
          I am a computer science PhD student at the University of Iowa, advised by
          Dr. Octav Chipara.
        </p>
        <p>
          I focus on solving biomedical problems using computer science techniques, particularly in the areas of computational topology and machine learning. My research interests include biomedical data analysis (imaging, physiological time series), developing pilot research software tools, mainly for cancer and brain research.
        </p>
        <p>
          Outside of research, I enjoy editing underwater photos and videos captured
          on scuba diving trips.
        </p>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-heading text-lg font-semibold text-foreground">
          Collaborators
        </h2>
        <ul className="flex flex-col gap-1.5 text-sm text-muted-foreground">
          <li>U. Iowa Human Brain Research Lab - Brain Functional Connectivity for Voice Pitch Control</li>
          <li>U. Iowa Otolaryngology Hoffman Lab - Swallowing Disorders using High Resolution Manometry and Computational Topology</li>
          <li>U. Wisconsin Dr. McCulloch Lab - Swallowing Disorders using High Resolution Manometry and Computational Topology</li>
          <li>U. Manitoba Dr. Ghavami Lab - Lipid Remodeling and Temozolomide Resistance</li>
          <li>Yonsei U. Dr. Na Young Kim Lab - Gait & Cognition</li>
        </ul>
      </section>
    </div>
  );
}
