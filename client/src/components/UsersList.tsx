import React, { useEffect, useState } from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import CircularProgress from "@mui/material/CircularProgress";
import Alert from "@mui/material/Alert";
import Box from "@mui/material/Box";
import axios from "../api/client.js";
import { User } from "../types.js";

const UsersList: React.FC = () => {
  const [users, setUsers] = useState<User[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    const fetchUsers = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await axios.get<User[]>("/users");
        if (!mounted) return;
        setUsers(res.data);
      } catch (err: any) {
        setError(err?.message || "Failed to fetch users");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchUsers();
    return () => {
      mounted = false;
    };
  }, []);

  if (loading)
    return (
      <Box display="flex" justifyContent="center">
        <CircularProgress />
      </Box>
    );
  if (error) return <Alert severity="error">{error}</Alert>;
  if (!users || users.length === 0)
    return <Alert severity="info">No users found</Alert>;

  return (
    <List>
      {users.map((u) => (
        <ListItem key={u.id} divider>
          <ListItemText primary={u.name} secondary={u.email} />
        </ListItem>
      ))}
    </List>
  );
};

export default UsersList;
