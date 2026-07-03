import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  renderToBuffer,
} from "@react-pdf/renderer";
import type { PublicPortfolio } from "@/types";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#1a1a1a",
  },
  header: {
    borderBottom: "2 solid #111827",
    paddingBottom: 10,
    marginBottom: 14,
  },
  name: { fontSize: 22, fontFamily: "Helvetica-Bold", marginBottom: 2 },
  contact: { fontSize: 9, color: "#4b5563", marginTop: 2 },
  bio: { marginTop: 6, fontSize: 10, color: "#374151", lineHeight: 1.4 },
  section: { marginBottom: 12 },
  sectionTitle: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 6,
    color: "#111827",
  },
  item: { marginBottom: 8 },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  itemTitle: { fontSize: 11, fontFamily: "Helvetica-Bold" },
  itemMeta: { fontSize: 9, color: "#6b7280" },
  itemDesc: { fontSize: 9, color: "#374151", marginTop: 2, lineHeight: 1.4 },
  tagRow: { flexDirection: "row", flexWrap: "wrap", marginTop: 3 },
  tag: {
    fontSize: 8,
    color: "#1f2937",
    backgroundColor: "#e5e7eb",
    borderRadius: 3,
    paddingVertical: 2,
    paddingHorizontal: 5,
    marginRight: 4,
    marginBottom: 3,
  },
  skillsRow: { flexDirection: "row", flexWrap: "wrap" },
});

function ResumeDocument({ data }: { data: PublicPortfolio }): React.JSX.Element {
  const { user, projects, experience } = data;
  const work = experience.filter((entry) => entry.type === "work");
  const education = experience.filter((entry) => entry.type === "education");

  const contactParts = [user.email, user.location].filter(Boolean);

  return (
    <Document
      title={`${user.name} - Resume`}
      author={user.name}
      creator="Devfolio"
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{user.name}</Text>
          {contactParts.length > 0 ? (
            <Text style={styles.contact}>{contactParts.join("  |  ")}</Text>
          ) : null}
          {user.socialLinks.github || user.socialLinks.website ? (
            <Text style={styles.contact}>
              {[user.socialLinks.website, user.socialLinks.github]
                .filter(Boolean)
                .join("  |  ")}
            </Text>
          ) : null}
          {user.bio ? <Text style={styles.bio}>{user.bio}</Text> : null}
        </View>

        {user.skills.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
            <View style={styles.skillsRow}>
              {user.skills.map((skill, index) => (
                <Text key={`${skill.name}-${index}`} style={styles.tag}>
                  {skill.name} ({skill.level})
                </Text>
              ))}
            </View>
          </View>
        ) : null}

        {work.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Experience</Text>
            {work.map((entry) => (
              <View key={entry.id} style={styles.item}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemTitle}>
                    {entry.title} — {entry.company}
                  </Text>
                  <Text style={styles.itemMeta}>{entry.duration}</Text>
                </View>
                {entry.description ? (
                  <Text style={styles.itemDesc}>{entry.description}</Text>
                ) : null}
              </View>
            ))}
          </View>
        ) : null}

        {projects.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Projects</Text>
            {projects.slice(0, 5).map((project) => (
              <View key={project.id} style={styles.item}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemTitle}>{project.title}</Text>
                  <Text style={styles.itemMeta}>{project.liveUrl}</Text>
                </View>
                {project.description ? (
                  <Text style={styles.itemDesc}>{project.description}</Text>
                ) : null}
                {project.techStack.length > 0 ? (
                  <View style={styles.tagRow}>
                    {project.techStack.map((tech) => (
                      <Text key={tech} style={styles.tag}>
                        {tech}
                      </Text>
                    ))}
                  </View>
                ) : null}
              </View>
            ))}
          </View>
        ) : null}

        {education.length > 0 ? (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {education.map((entry) => (
              <View key={entry.id} style={styles.item}>
                <View style={styles.itemHeader}>
                  <Text style={styles.itemTitle}>
                    {entry.title} — {entry.company}
                  </Text>
                  <Text style={styles.itemMeta}>{entry.duration}</Text>
                </View>
                {entry.description ? (
                  <Text style={styles.itemDesc}>{entry.description}</Text>
                ) : null}
              </View>
            ))}
          </View>
        ) : null}
      </Page>
    </Document>
  );
}

export async function renderResumePdf(data: PublicPortfolio): Promise<Buffer> {
  return renderToBuffer(<ResumeDocument data={data} />);
}
