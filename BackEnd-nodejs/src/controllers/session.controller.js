const logger = require('../utils/logger');
const sessionService = require('../services/session.service');

const getCurrentUser = async (req, res) => {
  try {
    const token = req.cookies.auth_token;

    const user = await sessionService.getCurrentUser(token);

    if (!user) {
      return res.status(401).json({ 
        success: false 
      });
    }

    logger.info('Handled GET /auth/me request');

    return res.status(200).json({
      success: true,
      data: { usuario: user }
    });

  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Token inválido o expirado'
    });
  }
};

module.exports = { getCurrentUser };
