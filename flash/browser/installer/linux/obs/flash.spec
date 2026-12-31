# Flash OBS package.
#
# This wraps the prebuilt, Widevine VMP signed Linux tarball produced by the
# Flash GitHub Actions build. There is no compilation here. The binaries are
# already stripped and VMP signed, so this spec must not strip or otherwise
# modify them: any change to the binaries invalidates the VMP signature and
# breaks DRM playback. That is why all of rpm's post-install binary processing
# is disabled below.
%global __os_install_post %{nil}
%global debug_package %{nil}
%global __strip /bin/true

%global mozappdir /usr/lib/flash
%global upstream_version @UPSTREAM_VERSION@

# Flash bundles its own NSS, NSPR, sqlite and so on. Let the package both
# provide and require those internal sonames so they satisfy each other; only
# drop the bundled libonnxruntime, which has no provider.
%global __requires_exclude_from ^%{mozappdir}/.*/libonnxruntime\\.so$

Name:           flash
Version:        @PACKAGE_VERSION@
Release:        0%{?dist}
Summary:        Flash, a privacy conscious web browser
License:        MPL-2.0
URL:            https://www.flash.com/
Vendor:         BrowserWorks
ExclusiveArch:  @RPM_ARCH@

Source0:        https://cdn.flash.com/flash/releases/%{upstream_version}/Linux_@RPM_ARCH@/flash-%{upstream_version}.tar.bz2#/flash-%{version}.tar.bz2
Source2:        flash.desktop
Source3:        flash.1
Source4:        package-prefs.js
Source5:        flash.appdata.xml

# Runtime dependencies are generated automatically from the binaries' shared
# library references (gtk3, X11, and the rest). The bundled sonames self satisfy.

%description
Flash is a customizable, privacy conscious web browser based on Firefox.

%prep
%setup -q -n flash -T -b 0

%build
# Nothing to build: prebuilt, VMP signed binaries.

%install
mkdir -p %{buildroot}%{mozappdir}
cp -a . %{buildroot}%{mozappdir}

mkdir -p %{buildroot}%{_bindir}
ln -s %{mozappdir}/flash %{buildroot}%{_bindir}/flash

install -D -m 0644 %{SOURCE2} %{buildroot}%{_datadir}/applications/flash.desktop
install -D -m 0644 %{SOURCE3} %{buildroot}%{_mandir}/man1/flash.1
install -D -m 0644 %{SOURCE5} %{buildroot}%{_datadir}/metainfo/flash.appdata.xml
install -D -m 0644 %{SOURCE4} %{buildroot}%{mozappdir}/defaults/pref/package-prefs.js

# Marker so Flash knows it is a packaged build (the in-app updater is off).
echo "This is a packaged app." > %{buildroot}%{mozappdir}/is-packaged-app

for size in 16 32 48 64 128; do
    install -D -m 0644 \
        %{buildroot}%{mozappdir}/browser/chrome/icons/default/default${size}.png \
        %{buildroot}%{_datadir}/icons/hicolor/${size}x${size}/apps/flash.png
done

%files
%dir %{mozappdir}
%{mozappdir}/*
%{_bindir}/flash
%{_datadir}/applications/flash.desktop
%{_mandir}/man1/flash.1*
%{_datadir}/metainfo/flash.appdata.xml
%{_datadir}/icons/hicolor/*/apps/flash.png

%changelog
* Wed Jun 17 2026 BrowserWorks <MrAlex94@users.noreply.github.com> - @PACKAGE_VERSION@-0
- Packaged release.
