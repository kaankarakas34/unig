-- 02_applications.sql
-- Applications table for UNİG membership

CREATE TABLE IF NOT EXISTS applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    phone VARCHAR(50) NOT NULL,
    city VARCHAR(100),
    district VARCHAR(100),
    school VARCHAR(255),
    department VARCHAR(255),
    hobbies TEXT,
    curiosity_topic TEXT,
    contribution TEXT,
    sharing_preference TEXT,
    mentorship_experience TEXT,
    content_followed TEXT,
    future_vision TEXT,
    community_expectation TEXT,
    status VARCHAR(50) DEFAULT 'PENDING',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

DROP TRIGGER IF EXISTS update_applications_updated_at ON applications;
CREATE TRIGGER update_applications_updated_at BEFORE UPDATE ON applications FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
