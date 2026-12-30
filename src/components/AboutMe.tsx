function AboutMe() {
  return (
    <div className="flex flex-col space-y-15 pt-15">
      {/* Bio Section */}
      <div className="space-y-4">
        <p>
          I&apos;m a <b>software engineer</b> currently working at Leonardo DRS RADA
          Technologies. Also, I graduated from the University of Pennsylvania
          with a <b>Master&apos;s in Computer and Information Technology</b> just over a year ago.
        </p>
        <p>
          In my free time I&apos;ve been spending some time building software projects to explore interests
          and continue to learn new things. I recently finished <b>automobile multi-object tracker</b> written
          in C++ that reads a real-world automotive radar dataset.
          My project before that was on a chat application in C to explore
          networking.
        </p>
        <p>
          My background blends <b>software, data, and research</b> - driven by a
          strong interest in building tools that solve real-world problems. When
          I&apos;m not programming, you&apos;ll find me tinkering with my
          espresso machine, bouldering, spending time with my family, or petting every dog I
          meet.
        </p>
      </div>

      {/* Now Section */}
      <div className="bg-muted/20 p-4 rounded-xl">
        <h3 className="text-base font-medium text-muted-foreground mb-2">
          Right now, I’m focused on:
        </h3>
        <ul className="list-disc pl-5 space-y-1">
          <li>Writing an automotive MOT in C++ to maximize my radar and C++ fun</li>
          <li>Learning Vim because speed</li>
          <li>~Passivley~ Leetcoding for my DS&A skills</li>
        </ul>
      </div>
    </div>
  );
}

export default AboutMe;
