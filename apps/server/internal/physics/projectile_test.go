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

func TestPhoenixShot2TurnsIntoVerticalDive(t *testing.T) {
	terrain := NewFlatTerrain(2400, 1600, 1500)
	result := SimulateProjectileAdv(ProjectileConfig{
		Origin:      Vec2{X: 100, Y: 1000},
		AngleDeg:    55,
		Power:       70,
		By:          375,
		Ax:          66,
		Ay:          0.70,
		BaseDamage:  220,
		BlastRadius: 42,
		Facing:      1,
		PhoenixDive: true,
	}, terrain, nil)

	if len(result.Trajectory) < 80 {
		t.Fatalf("expected a full rising and diving trajectory, got %d points", len(result.Trajectory))
	}

	// The 1200ms phase change is the 75th 16ms sample. From there the
	// projectile must hold X and continue downward (screen-space Y increases).
	diveIndex := 75
	before := result.Trajectory[diveIndex-1]
	firstDive := result.Trajectory[diveIndex]
	last := result.Trajectory[len(result.Trajectory)-1]
	if firstDive.X <= result.Trajectory[0].X {
		t.Fatalf("Phoenix should travel horizontally during its climb: origin=%v dive=%v", result.Trajectory[0], firstDive)
	}
	for i := diveIndex + 1; i < len(result.Trajectory); i++ {
		if result.Trajectory[i].X != firstDive.X {
			t.Fatalf("Phoenix dive must remain vertical at sample %d: x=%f, expected %f", i, result.Trajectory[i].X, firstDive.X)
		}
	}
	if last.Y <= firstDive.Y {
		t.Fatalf("Phoenix dive should descend after the transition: first=%v last=%v", firstDive, last)
	}
}
