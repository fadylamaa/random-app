FROM public.ecr.aws/amazonlinux/amazonlinux:2023

# Install Node.js 20
RUN dnf update -y && \
    dnf install -y nodejs20 nodejs20-npm shadow-utils && \
    dnf clean all

# Create non-root user
RUN groupadd -r appuser && useradd -r -g appuser appuser

WORKDIR /app

# Copy application source
COPY --chown=appuser:appuser index.js ./

USER appuser

EXPOSE 3000

CMD ["node", "index.js"]
