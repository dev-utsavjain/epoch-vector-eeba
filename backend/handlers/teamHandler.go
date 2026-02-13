package handlers

import (
	"net/http"

	"backend/db"
	"backend/models"
	"backend/utils"
)

func GetTeamMembers(w http.ResponseWriter, r *http.Request) {
	var teamMembers []models.Team
	if err := db.DB.Where("is_active = ?", true).Order("display_order ASC").Find(&teamMembers).Error; err != nil {
		utils.SendError(w, "Failed to fetch team members", http.StatusInternalServerError)
		return
	}
	utils.SendSuccess(w, teamMembers)
}
