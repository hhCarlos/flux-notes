package data

type APIResponse[T any] struct {
	Status      string `json:"status"`
	Message     string `json:"message"`
	Version     string `json:"version"`
	Environment string `json:"environment"`
	Data        T      `json:"data"`
}
