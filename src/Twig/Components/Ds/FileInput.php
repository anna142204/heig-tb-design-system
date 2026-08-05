<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:FileInput',
    template: 'ds/FileInput/FileInput.html.twig',
)]
final class FileInput
{
    public ?string $label = null;
    public ?string $labelHelpText = null;
    public ?string $helperText = null;
    public string $buttonText = 'Choisir des fichiers';
    public string $placeholderText = 'Aucun fichier choisi';
    public ?string $id = null;
    public ?string $name = null;
    public ?string $accept = null;
    public string|bool $multiple = false;
    public string|bool $required = false;
    public string|bool $disabled = false;
}
