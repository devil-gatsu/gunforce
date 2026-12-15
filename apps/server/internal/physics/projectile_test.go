package physics

import (
	"testing"
)

func TestProjectileStraightShot(t *testing.T) {
	terrain := NewFlatTerrain(2400, 600, 500)
	result := SimulateProjectile(
		Vec2{X: 100, Y: 450}, // origin
		45.0,                  // angle degrees
		50.0,                  // power (0-100)
		Vec2{X: 0, Y: 0},      // no wind
		0.25,                  // gravity
		terrain,
		nil, // no mobile targets
	)

	if result.HitType != HitTerrain {
		t.Fatalf("expected HitTerrain, got %v", result.HitType)
	}

	if result.ImpactPos.X <= 100 {
		t.Errorf("expected impact X > 100, got %f", result.ImpactPos.X)
	}

	if result.ImpactPos.Y < 498 {
		t.Errorf("expected impact Y >= 498, got %f", result.ImpactPos.Y)
	}

	if len(result.Trajectory) < 5 {
		t.Errorf("expected trajectory points >= 5, got %d", len(result.Trajectory))
	}
}

func TestProjectileWithWind(t *testing.T) {
	terrain := NewFlatTerrain(2400, 600, 500)

	// Shot with no wind
	shotNoWind := SimulateProjectile(
		Vec2{X: 100, Y: 450},
		45.0,
		35.0,
		Vec2{X: 0, Y: 0},
		0.25,
		terrain,
		nil,
	)

	// Shot with tailwind (pushing right)
	shotTailwind := SimulateProjectile(
		Vec2{X: 100, Y: 450},
		45.0,
		35.0,
		Vec2{X: 1.5, Y: 0},
		0.25,
		terrain,
		nil,
	)

	if shotTailwind.ImpactPos.X <= shotNoWind.ImpactPos.X {
		t.Errorf("expected tailwind shot to travel further: tailwind=%f, nowind=%f",
			shotTailwind.ImpactPos.X, shotNoWind.ImpactPos.X)
	}
}

func TestPhoenixSSReversesAndPiercesTerrain(t *testing.T) {
	terrain := NewFlatTerrain(2400, 1600, 1500)
	result := SimulateProjectileAdv(ProjectileConfig{
		Origin:      Vec2{X: 900, Y: 1000},
		AngleDeg:    55,
		Power:       70,
		By:          375,
		Ax:          66,
		Ay:          0.70,
		WindFactor:  1.25,
		BaseDamage:  500,
		BlastRadius: 58,
		Facing:      1,
		PhoenixSS:   true,
	}, terrain, nil)

	if result.HitType != HitTerrain {
		t.Fatalf("expected Phoenix SS to finish at the map bottom, got %v", result.HitType)
	}
	if len(result.Trajectory) < 20 {
		t.Fatalf("expected a long rising and diving path, got %d points", len(result.Trajectory))
	}
	apexIndex := 0
	for i := 1; i < len(result.Trajectory); i++ {
		if result.Trajectory[i].Y < result.Trajectory[apexIndex].Y {
			apexIndex = i
		}
	}
	if apexIndex <= 0 || apexIndex >= len(result.Trajectory)-1 {
		t.Fatalf("expected a distinct apex inside trajectory, index=%d", apexIndex)
	}
	if result.Trajectory[len(result.Trajectory)-1].X >= result.Trajectory[apexIndex].X {
		t.Fatalf("Phoenix SS must reverse horizontally after apex: apex=%v final=%v",
			result.Trajectory[apexIndex], result.Trajectory[len(result.Trajectory)-1])
	}
	if len(result.TunnelDeltas) == 0 {
		t.Fatal("expected Phoenix SS to excavate a continuous tunnel through terrain")
	}
}
