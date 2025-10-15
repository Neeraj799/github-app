import Favorite from "../models/favorite.js";

export const addFavorite = async (req, res) => {
  try {
    const userId = req.user.id;
    console.log(userId);

    const { repoId, name, url, stars, language, description } = req.body;

    if (!repoId || !name || !url)
      return res
        .status(400)
        .json({ message: "repoId, name and url are required" });

    const existing = await Favorite.findOne({ user: userId, repoId });
    if (existing)
      return res.status(400).json({ message: "Already added to favorites" });

    const favorite = await Favorite.create({
      user: req.user.id,
      repoId,
      name,
      url,
      stars,
      language,
      description,
    });

    return res.status(201).json({ success: true, data: favorite });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};

export const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ user: req.user.id }).sort({
      createdAt: -1,
    });
    return res.json({ success: true, data: favorites });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};

export const deleteFavorite = async (req, res) => {
  try {
    const { id } = req.params;
    const favorite = await Favorite.findOneAndDelete({
      _id: id,
      user: req.user.id,
    });
    if (!favorite)
      return res.status(404).json({ message: "Favorite not found" });
    res.json({ message: "Favorite removed" });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ success: false, message: "Internal Server Error" });
  }
};
