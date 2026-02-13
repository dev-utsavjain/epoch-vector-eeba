package models

import (
	"time"
	"gorm.io/gorm"
)

type Contact struct {
	ID          int64          `gorm:"primaryKey;autoIncrement" json:"id"`
	Email       string         `gorm:"type:varchar(255);not null" json:"email"`
	IsRead      bool           `gorm:"default:false" json:"is_read"`
	IsResponded bool           `gorm:"default:false" json:"is_responded"`
	Message     string         `gorm:"type:text;not null" json:"message"`
	Name        string         `gorm:"type:varchar(100);not null" json:"name"`
	Subject     string         `gorm:"type:varchar(200)" json:"subject"`
	CreatedAt   time.Time      `gorm:"autoCreateTime" json:"created_at"`
	DeletedAt   gorm.DeletedAt `gorm:"index" json:"-"`
}

func (Contact) TableName() string {
	return "contacts"
}
