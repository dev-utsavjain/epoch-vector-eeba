package handlers

import (
	"net/http"

	"backend/db"
	"backend/models"
	"backend/utils"
)

func GetFeatures(w http.ResponseWriter, r *http.Request) {
	var features []models.Feature
	if err := db.DB.Where("is_active = ?", true).Order("display_order ASC").Find(&features).Error; err != nil {
		utils.SendError(w, "Failed to fetch features", http.StatusInternalServerError)
		return
	}
	utils.SendSuccess(w, features)
}
