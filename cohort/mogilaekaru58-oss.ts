interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Jackson Mogila",
  location: "Kakuma, Kenya",
  goals: [
    "Become a full-stack software engineer",
    "Build useful applications",
    "Improve my programming skills",
    "Create solutions for my community"
  ],
  githubUrl: "https://github.com/mogilaekaru58-oss"
};

function introduce(member: CohortMember): string {
  return `My name is ${member.name}, I am from ${member.location}, my goals are to ${member.goals.join(", ")}, and my GitHub profile is ${member.githubUrl}`;
}

console.log(introduce(member));
