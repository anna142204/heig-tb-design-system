<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:Button',
    template: 'ds/Button/Button.html.twig',
)]
final class Button
{
    public string $variant = 'primary';
    public string $size = 'medium';
    public ?string $iconLeft = null;
    public ?string $iconRight = null;
    public string $type = 'button';
    public bool $disabled = false;
    public ?string $label = null;
    public ?string $href = null;
}
