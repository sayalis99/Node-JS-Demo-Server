import ApiService from "../services/APIServices.js";

class LocationController {
  async getLatLong(req, res, next) {
      res.status(200).json({
        success: true,
        Lat: '21.23423423423',
        Long: '21.23423423423',
      });
    next();
  }

}

export default new LocationController();
