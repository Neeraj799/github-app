import axios from "axios";

export const searchRepos = async (req, res) => {
  try {
    const { keyword } = req.params;

    if (!keyword) {
      return res.status(400).json({ message: "Keyword is required" });
    }

    const response = await axios.get(
      `https://api.github.com/search/repositories?q=${encodeURIComponent(
        keyword
      )}&per_page=10`
    );

    const repos = response.data.items.map((repo) => ({
      repoId: repo.id,
      name: repo.name,
      url: repo.html_url,
      stars: repo.stargazers_count,
      language: repo.language,
      description: repo.description,
    }));

    return res.status(200).json({ success: true, data: repos });
  } catch (error) {
    console.error("GitHub API error:", error.message);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
