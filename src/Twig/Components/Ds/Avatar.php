<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:Avatar',
    template: 'ds/Avatar/Avatar.html.twig',
)]
final class Avatar
{
    public string $initials = '';
    public ?string $photo = null;
    public string $size = 'sm'; // sm|lg
    public string|bool $muted = false;
    public ?string $href = null;
    public string $overlayTitle = 'Ouvrir le dossier';
}
