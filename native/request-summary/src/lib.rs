/// Returns the UTF-8 byte length of a request body.
pub fn body_size(body: &str) -> usize {
    body.len()
}

#[cfg(test)]
mod tests {
    use super::body_size;

    #[test]
    fn measures_bytes_on_the_wire() {
        assert_eq!(body_size(""), 0);
        assert_eq!(body_size("ping"), 4);
        assert_eq!(body_size("请求"), 6);
    }
}
