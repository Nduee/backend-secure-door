const db = require('../models');
const { signAccessToken, signRefreshToken, verifyRefreshToken } = require('../utils/jwt');

// NOTE: This is a simplified Google auth stub. In production, verify the Google ID token
// using google-auth-library and confirm emails.
async function googleSignIn(req, res, next) {
  try {
    const { google_id, email, name } = req.body;
    if (!email) return res.status(400).json({ error: 'email required' });

    let user = await db.User.findOne({ where: { email } });
    if (!user) {
      user = await db.User.create({ google_id, email, name });
    } else {
      // update google_id if provided
      if (google_id && !user.google_id) {
        user.google_id = google_id;
        await user.save();
      }
    }

    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);

    // persist refresh token (simple approach)
    user.refresh_token = refreshToken;
    await user.save();

    res.json({ accessToken, refreshToken });
  } catch (err) {
    next(err);
  }
}

async function refresh(req, res, next) {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(400).json({ error: 'refreshToken required' });

    const payload = verifyRefreshToken(refreshToken);
    const user = await db.User.findByPk(payload.sub);
    if (!user) return res.status(401).json({ error: 'Invalid refresh token' });
    if (user.refresh_token !== refreshToken) return res.status(401).json({ error: 'Refresh token mismatch' });

    const accessToken = signAccessToken(user);
    const newRefreshToken = signRefreshToken(user);
    user.refresh_token = newRefreshToken;
    await user.save();

    res.json({ accessToken, refreshToken: newRefreshToken });
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired refresh token' });
  }
}

async function logout(req, res, next) {
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ error: 'userId required' });
    const user = await db.User.findByPk(userId);
    if (user) {
      user.refresh_token = null;
      await user.save();
    }
    res.json({ success: true });
  } catch (err) {
    next(err);
  }
}

module.exports = { googleSignIn, refresh, logout };
