        system_file = '/etc/passwd'
        st = File.stat(system_file)
        st.should_not.owned?
