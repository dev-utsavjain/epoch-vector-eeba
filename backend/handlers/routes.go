package handlers

import "net/http"

// RegisterRoutes registers all generated API routes
func RegisterRoutes(mux *http.ServeMux) {
	mux.HandleFunc("GET /api/features", GetFeatures)
	mux.HandleFunc("GET /api/testimonials", GetTestimonials)
	mux.HandleFunc("GET /api/team", GetTeamMembers)
}
